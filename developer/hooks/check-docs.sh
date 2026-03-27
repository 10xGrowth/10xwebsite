#!/bin/bash
# Git pre-commit hook: warns when documentation-critical files are changed
# without corresponding devnote updates.
#
# Install: copy or symlink to .git/hooks/pre-commit
#   cp developer/hooks/check-docs.sh .git/hooks/pre-commit
#   chmod +x .git/hooks/pre-commit
#
# Override: git commit --no-verify (use sparingly)

STAGED=$(git diff --cached --name-only)

# Map: source pattern -> expected doc file
declare -A DOC_MAP
DOC_MAP["packages/db/src/schema.ts"]="developer/devnotes/03-database.md developer/devnotes/packages/db.md"
DOC_MAP["packages/db/src/seed.ts"]="developer/devnotes/packages/db.md"
DOC_MAP["packages/auth/src"]="developer/devnotes/packages/auth.md"
DOC_MAP["packages/ui/src"]="developer/devnotes/packages/ui.md"
DOC_MAP["packages/community/src"]="developer/devnotes/packages/community.md"
DOC_MAP["packages/circles/src"]="developer/devnotes/packages/circles.md"
DOC_MAP["packages/config/src"]="developer/devnotes/packages/config.md"
DOC_MAP["packages/llm/src"]="developer/devnotes/packages/llm.md"
DOC_MAP["packages/api-contract/src"]="developer/devnotes/packages/api-contract.md"
DOC_MAP["packages/tailwind-config"]="developer/devnotes/04-tailwind-config.md"
DOC_MAP["turbo.json"]="developer/devnotes/02-deployment.md"

WARNINGS=""

for pattern in "${!DOC_MAP[@]}"; do
  # Check if any staged file matches this source pattern
  MATCHED=$(echo "$STAGED" | grep "^$pattern" || true)
  if [ -z "$MATCHED" ]; then
    continue
  fi

  # Check if the corresponding doc was also staged
  DOC_FILES="${DOC_MAP[$pattern]}"
  DOC_UPDATED=false
  for doc in $DOC_FILES; do
    if echo "$STAGED" | grep -q "^$doc"; then
      DOC_UPDATED=true
      break
    fi
  done

  if [ "$DOC_UPDATED" = false ]; then
    SOURCE_LABEL=$(echo "$pattern" | sed 's|packages/||; s|/src.*||')
    WARNINGS="$WARNINGS\n  - $SOURCE_LABEL changed, but $DOC_FILES was not updated"
  fi
done

if [ -n "$WARNINGS" ]; then
  echo ""
  echo "=========================================="
  echo "  Documentation may need updating"
  echo "=========================================="
  echo -e "$WARNINGS"
  echo ""
  echo "Docs to update: open devtools at http://localhost:3003/freshness"
  echo "To skip this check: git commit --no-verify"
  echo "=========================================="
  echo ""
  # Warning only — does not block the commit
  # Change "exit 0" to "exit 1" to make this a hard block
  exit 0
fi
