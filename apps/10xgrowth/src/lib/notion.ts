// Server-only: reads NOTION_API_KEY. Import from API routes, never from client code.
// Writes form submissions as rows in a Notion database.
//
// Required env vars:
//   NOTION_API_KEY      — secret of a Notion internal integration
//   NOTION_DATABASE_ID  — the database the integration has been shared with
//
// The database must have these properties (names are case-sensitive):
//   Name (Title) · Email (Email) · Phone (Phone) · Type (Select) · Message (Text)

const NOTION_API_URL = "https://api.notion.com/v1/pages";
const NOTION_VERSION = "2022-06-28";
// Notion caps each rich-text object at 2000 characters.
const RICH_TEXT_LIMIT = 2000;
const PUBLIC_ERROR = "Could not save your submission. Please try again later.";

export interface NotionSubmission {
  type: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
}

function richText(content: string) {
  const chunks = [];
  for (let i = 0; i < content.length; i += RICH_TEXT_LIMIT) {
    chunks.push({ type: "text", text: { content: content.slice(i, i + RICH_TEXT_LIMIT) } });
  }
  return chunks;
}

export async function createNotionSubmission(submission: NotionSubmission) {
  const apiKey = process.env.NOTION_API_KEY;
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!apiKey || !databaseId) {
    console.error("[notion] NOTION_API_KEY / NOTION_DATABASE_ID missing");
    throw new Error(PUBLIC_ERROR);
  }

  const properties: Record<string, unknown> = {
    Name: { title: richText(submission.name) },
    Email: { email: submission.email },
    Type: { select: { name: submission.type } },
  };
  if (submission.phone) properties.Phone = { phone_number: submission.phone };
  if (submission.message) properties.Message = { rich_text: richText(submission.message) };

  const response = await fetch(NOTION_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ parent: { database_id: databaseId }, properties }),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error(`[notion] ${response.status} ${detail}`);
    throw new Error(PUBLIC_ERROR);
  }
}
