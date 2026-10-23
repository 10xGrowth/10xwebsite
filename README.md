# 10xGrowth Website

Marketing site for [10xgrowth.com](https://10xgrowth.com), built with Next.js 15 in a small Turborepo.

## Getting started

```bash
pnpm install
cp apps/10xgrowth/.env.example apps/10xgrowth/.env.local   # then fill in the Notion values
pnpm dev                                                    # http://localhost:3000
```

## Forms → Notion

The contact, newsletter and E31 enquiry forms save each submission as a row in a Notion database.

1. Create a Notion database with these properties: **Name** (Title), **Email** (Email), **Phone** (Phone), **Type** (Select), **Message** (Text).
2. Create an internal integration at <https://www.notion.so/profile/integrations> and copy its secret.
3. In the database, open **••• → Connections** and add the integration.
4. Set `NOTION_API_KEY` and `NOTION_DATABASE_ID` in `apps/10xgrowth/.env.local` and in the Vercel project's environment variables.

See [CLAUDE.md](CLAUDE.md) for architecture details.
