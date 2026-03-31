import { db, comments } from "@platform/db/server";

async function run() {
  try {
    console.log("Directly inserting comment...");
    const res = await db.insert(comments).values({
      postId: "00000000-0000-0000-0000-000000000000",
      userId: "00000000-0000-0000-0000-000000000000",
      commentText: "Test comment directly",
    }).returning();
    console.log("Result:", res);
  } catch (err) {
    console.error("FATAL ERROR:", err);
  }
}

run();
