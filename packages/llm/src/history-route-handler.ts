import { NextRequest, NextResponse } from "next/server";
import { db, chatSessions, chatMessages, apps } from "@platform/db/server";
import { eq, desc, and } from "drizzle-orm";

export function createHistoryRouteHandler() {
  return async function POST(req: NextRequest) {
    try {
      const body = await req.json();
      const { action, userId, appSlug, message, sessionId } = body;

      if (!userId || !appSlug) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
      }

      // Find the appId for the given appSlug
      const appRecord = await db.select().from(apps).where(eq(apps.slug, appSlug)).limit(1);
      if (appRecord.length === 0) {
        return NextResponse.json({ error: "App not found" }, { status: 404 });
      }
      const appId = appRecord[0].id;

      if (action === "fetch") {
        // Fetch the most recent chat session for this user in this app
        const sessionResult = await db.select()
          .from(chatSessions)
          .where(and(eq(chatSessions.userId, userId), eq(chatSessions.appId, appId)))
          .orderBy(desc(chatSessions.updatedAt))
          .limit(1);

        if (sessionResult.length === 0) {
          return NextResponse.json({ session: null, messages: [] });
        }

        const session = sessionResult[0];
        
        // Fetch associated messages
        const msgs = await db.select()
          .from(chatMessages)
          .where(eq(chatMessages.sessionId, session.id))
          .orderBy(chatMessages.createdAt);

        return NextResponse.json({ session, messages: msgs });
      }

      if (action === "save") {
        // Save a message (user or assistant)
        let sid = sessionId;

        if (!sid) {
          // Check if session exists today or create one
          const newSession = await db.insert(chatSessions).values({
            userId,
            appId,
            title: "Chat Session",
          }).returning();
          sid = newSession[0].id;
        } else {
          // Update updated_at
          await db.update(chatSessions)
            .set({ updatedAt: new Date() })
            .where(eq(chatSessions.id, sid));
        }

        if (message) {
          await db.insert(chatMessages).values({
            sessionId: sid,
            role: message.role,
            content: message.content,
          });
        }

        return NextResponse.json({ sessionId: sid });
      }

      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    } catch (err) {
      console.error("Chat history error:", err);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  };
}
