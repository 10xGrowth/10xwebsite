import { db } from "./db";
import { apps, profileTypes } from "./schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed Apps
  const appsToSeed = [
    { slug: "10xgrowth", name: "10xGrowth", domain: "10xgrowth.com" },
    { slug: "sasarjan", name: "SaSarjan", domain: "sasarjan.com" },
    { slug: "talentexcel", name: "TalentExcel", domain: "talentexcel.com" },
  ];

  for (const app of appsToSeed) {
    const existing = await db.query.apps.findFirst({
      where: eq(apps.slug, app.slug),
    });

    if (!existing) {
      console.log(`  Creating app: ${app.name}`);
      await db.insert(apps).values(app);
    } else {
      console.log(`  App already exists: ${app.name}`);
    }
  }

  // Seed Profile Types
  const typesToSeed = [
    { slug: "entrepreneur", label: "Entrepreneur" },
    { slug: "investor", label: "Investor" },
    { slug: "student", label: "Student" },
    { slug: "professional", label: "Professional" },
  ];

  for (const type of typesToSeed) {
    const existing = await db.query.profileTypes.findFirst({
      where: eq(profileTypes.slug, type.slug),
    });

    if (!existing) {
      console.log(`  Creating profile type: ${type.label}`);
      await db.insert(profileTypes).values(type);
    } else {
      console.log(`  Profile type already exists: ${type.label}`);
    }
  }

  console.log("✅ Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
