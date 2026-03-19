import { db } from "./db";
import { apps, profileTypes, postTypePermissions } from "./schema";
import { eq, and } from "drizzle-orm";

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

  // Seed Post Type Permissions
  // Fetch all profile type records
  const allProfileTypes = await db.query.profileTypes.findMany();
  const profileTypeMap = Object.fromEntries(allProfileTypes.map((pt) => [pt.slug, pt.id]));

  const permissionsToSeed: { profileTypeSlug: string; postTypes: string[] }[] = [
    {
      profileTypeSlug: "entrepreneur",
      postTypes: ["knowledge", "story", "idea", "event", "job", "internship", "solution"],
    },
    {
      profileTypeSlug: "investor",
      postTypes: ["knowledge", "story", "idea", "event", "fellowship", "investment"],
    },
    {
      profileTypeSlug: "student",
      postTypes: ["knowledge", "story", "idea", "event", "internship", "learning"],
    },
    {
      profileTypeSlug: "professional",
      postTypes: ["knowledge", "story", "idea", "event", "job", "problem"],
    },
  ];

  for (const { profileTypeSlug, postTypes } of permissionsToSeed) {
    const profileTypeId = profileTypeMap[profileTypeSlug];
    if (!profileTypeId) {
      console.log(`  ⚠️  Profile type not found: ${profileTypeSlug}`);
      continue;
    }

    for (const postType of postTypes) {
      const existing = await db.query.postTypePermissions.findFirst({
        where: and(
          eq(postTypePermissions.profileTypeId, profileTypeId),
          eq(postTypePermissions.postType, postType)
        ),
      });

      if (!existing) {
        console.log(`  Creating permission: ${profileTypeSlug} → ${postType}`);
        await db.insert(postTypePermissions).values({ profileTypeId, postType });
      } else {
        console.log(`  Permission already exists: ${profileTypeSlug} → ${postType}`);
      }
    }
  }

  console.log("✅ Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
