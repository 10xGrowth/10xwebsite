import { db } from "./db";
import {
  apps, profileTypes, postTypePermissions,
  circles, circleMemberships, circleMilestones,
  circleFunds, globalProfiles, userProfiles,
  userAppMemberships, posts,
} from "./schema";
import { eq, and } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // ── Seed Apps ──
  const appsToSeed = [
    { slug: "10xgrowth", name: "10xGrowth", domain: "10xgrowth.com" },
    { slug: "sasarjan", name: "SaSarjan", domain: "sasarjan.com" },
    { slug: "talentexcel", name: "TalentExcel", domain: "talentexcel.com" },
    { slug: "sevapremi", name: "SevaPremi", domain: "sevapremi.com" },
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

  // ── Seed Profile Types ──
  const typesToSeed = [
    { slug: "entrepreneur", label: "Entrepreneur" },
    { slug: "investor", label: "Investor" },
    { slug: "student", label: "Student" },
    { slug: "professional", label: "Professional" },
    { slug: "volunteer", label: "Volunteer" },
    { slug: "organizer", label: "Organizer" },
    { slug: "donor", label: "Donor" },
    { slug: "ngo", label: "NGO" },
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

  // ── Seed Post Type Permissions ──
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
    // SevaPremi profile types
    {
      profileTypeSlug: "volunteer",
      postTypes: ["knowledge", "story", "idea", "event", "circle_update"],
    },
    {
      profileTypeSlug: "organizer",
      postTypes: ["knowledge", "story", "idea", "event", "circle_update", "job", "solution"],
    },
    {
      profileTypeSlug: "donor",
      postTypes: ["knowledge", "story", "idea", "event"],
    },
    {
      profileTypeSlug: "ngo",
      postTypes: ["knowledge", "story", "idea", "event", "circle_update", "job", "internship", "solution", "problem"],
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

  // ── SevaPremi Demo Data ──
  const sevapremiApp = await db.query.apps.findFirst({
    where: eq(apps.slug, "sevapremi"),
  });
  if (!sevapremiApp) {
    console.log("  ⚠️  SevaPremi app not found, skipping demo data");
    console.log("✅ Seeding complete!");
    process.exit(0);
  }

  console.log("\n🌱 Seeding SevaPremi demo data...");

  // ── Demo Users ──
  const demoUsers = [
    { id: "00000000-0000-0000-0000-000000000001", fullName: "Priya Sharma", email: "priya@demo.sevapremi.com", profileTypes: ["organizer", "entrepreneur"] },
    { id: "00000000-0000-0000-0000-000000000002", fullName: "Dr. Karthik Rajan", email: "karthik@demo.sevapremi.com", profileTypes: ["professional", "volunteer"] },
    { id: "00000000-0000-0000-0000-000000000003", fullName: "Ananya Iyer", email: "ananya@demo.sevapremi.com", profileTypes: ["ngo"] },
    { id: "00000000-0000-0000-0000-000000000004", fullName: "Meera Venkatesh", email: "meera@demo.sevapremi.com", profileTypes: ["volunteer", "organizer"] },
  ];

  for (const user of demoUsers) {
    const existing = await db.query.globalProfiles.findFirst({
      where: eq(globalProfiles.id, user.id),
    });
    if (!existing) {
      console.log(`  Creating demo user: ${user.fullName}`);
      await db.insert(globalProfiles).values({
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      });
    }

    // App membership
    const existingMembership = await db.query.userAppMemberships.findFirst({
      where: and(
        eq(userAppMemberships.userId, user.id),
        eq(userAppMemberships.appId, sevapremiApp.id),
      ),
    });
    if (!existingMembership) {
      await db.insert(userAppMemberships).values({
        userId: user.id,
        appId: sevapremiApp.id,
        role: "member",
      });
    }

    // User profiles
    for (const ptSlug of user.profileTypes) {
      const ptId = profileTypeMap[ptSlug];
      if (!ptId) continue;
      const existingProfile = await db.query.userProfiles.findFirst({
        where: and(
          eq(userProfiles.userId, user.id),
          eq(userProfiles.appId, sevapremiApp.id),
          eq(userProfiles.profileTypeId, ptId),
        ),
      });
      if (!existingProfile) {
        await db.insert(userProfiles).values({
          userId: user.id,
          appId: sevapremiApp.id,
          profileTypeId: ptId,
          title: `${user.fullName} - ${ptSlug}`,
          isPrimary: user.profileTypes.indexOf(ptSlug) === 0,
        });
      }
    }
  }

  // ── Demo Circles ──
  const circleData = [
    {
      title: "Vegan Auroville",
      description: "Promoting plant-based living in Auroville. Weekly vegan cooking sessions, awareness camps, and restaurant partnerships.",
      category: "health",
      creatorId: demoUsers[0].id, // Priya
      location: "Auroville, Tamil Nadu",
      state: "Tamil Nadu",
      city: "Auroville",
      targetMembers: 200,
      members: [demoUsers[0].id, demoUsers[1].id, demoUsers[2].id], // Priya (creator), Karthik, Ananya
      milestones: [
        { title: "Launch awareness campaign", status: "completed", sortOrder: 1 },
        { title: "Partner with 5 local restaurants for vegan menu", status: "in_progress", sortOrder: 2 },
        { title: "Host monthly vegan food festival", status: "pending", sortOrder: 3 },
        { title: "200 pledges for plant-based living", status: "pending", sortOrder: 4 },
      ],
    },
    {
      title: "100 Smoke-Free Lives",
      description: "Helping 100 people quit smoking through peer support, de-addiction counseling, and daily accountability check-ins.",
      category: "health",
      creatorId: demoUsers[1].id, // Karthik
      location: "Chennai, Tamil Nadu",
      state: "Tamil Nadu",
      city: "Chennai",
      targetMembers: 100,
      members: [demoUsers[1].id, demoUsers[0].id, demoUsers[3].id], // Karthik (creator), Priya, Meera (admin)
      memberRoles: { [demoUsers[3].id]: "admin" },
      milestones: [
        { title: "Recruit 20 initial participants", status: "completed", sortOrder: 1 },
        { title: "Set up daily accountability WhatsApp group", status: "completed", sortOrder: 2 },
        { title: "First 30-day milestone — 50% still smoke-free", status: "in_progress", sortOrder: 3 },
        { title: "60-day follow-up and celebration", status: "pending", sortOrder: 4 },
      ],
      updates: [
        { title: "Day 15 update", description: "Day 15: 18 out of 20 still going strong! The peer support is making a huge difference.", postType: "circle_update" },
        { title: "Craving support session", description: "Craving support session tomorrow at 6pm — all participants welcome. Location: Community Hall, T. Nagar.", postType: "circle_update" },
      ],
    },
    {
      title: "Accident-Free Auroville",
      description: "Making Auroville roads safer — speed breakers, signage, awareness drives, and volunteer traffic marshals at key junctions.",
      category: "rural_development",
      creatorId: demoUsers[2].id, // Ananya
      location: "Auroville, Tamil Nadu",
      state: "Tamil Nadu",
      city: "Auroville",
      targetMembers: 50,
      members: [demoUsers[2].id, demoUsers[1].id], // Ananya (creator), Karthik
      milestones: [
        { title: "Map all accident-prone spots", status: "completed", sortOrder: 1 },
        { title: "Install reflective signage at 10 junctions", status: "in_progress", sortOrder: 2 },
        { title: "Launch volunteer traffic marshal program", status: "pending", sortOrder: 3 },
        { title: "Zero accidents for 30 consecutive days", status: "pending", sortOrder: 4 },
      ],
      fund: { targetAmount: 5000000, raisedAmount: 1250000 }, // ₹50,000 target, ₹12,500 raised (in paise)
    },
    {
      title: "Zero Waste Girivalam",
      description: "Making the sacred Girivalam route in Tiruvannamalai completely waste-free. Weekly cleanups, waste segregation stations, and plastic-free pledge from shops.",
      category: "environment",
      creatorId: demoUsers[3].id, // Meera
      location: "Tiruvannamalai, Tamil Nadu",
      state: "Tamil Nadu",
      city: "Tiruvannamalai",
      targetMembers: 300,
      members: [demoUsers[3].id, demoUsers[0].id, demoUsers[2].id, demoUsers[1].id], // Meera (creator), Priya, Ananya, Karthik
      milestones: [
        { title: "Baseline waste audit of the 14km route", status: "completed", sortOrder: 1 },
        { title: "Set up 20 waste segregation stations", status: "in_progress", sortOrder: 2 },
        { title: "Get 50 shops to take plastic-free pledge", status: "pending", sortOrder: 3 },
        { title: "Achieve zero visible waste on full moon Girivalam day", status: "pending", sortOrder: 4 },
      ],
      fund: { targetAmount: 10000000, raisedAmount: 3500000 }, // ₹1,00,000 target, ₹35,000 raised (in paise)
      updates: [
        { title: "Route audit complete", description: "We've completed the baseline waste audit! Identified 47 hotspots across the 14km route. Full report available soon.", postType: "circle_update" },
        { title: "First 5 stations installed", description: "5 waste segregation stations are now live near the main temple area. Volunteers are manning them during peak hours.", postType: "circle_update" },
        { title: "Shop pledge drive kickoff", description: "Starting our plastic-free pledge drive this weekend. Need 10 volunteers to cover the market area. Sign up in the comments!", postType: "circle_update" },
      ],
    },
  ];

  for (const cd of circleData) {
    // Check if circle already exists by title + app
    const existingCircle = await db.query.circles.findFirst({
      where: and(
        eq(circles.title, cd.title),
        eq(circles.appId, sevapremiApp.id),
      ),
    });

    if (existingCircle) {
      console.log(`  Circle already exists: ${cd.title}`);
      continue;
    }

    console.log(`  Creating circle: ${cd.title}`);
    const [circle] = await db.insert(circles).values({
      appId: sevapremiApp.id,
      creatorId: cd.creatorId,
      title: cd.title,
      description: cd.description,
      category: cd.category,
      status: "active",
      location: cd.location,
      state: cd.state,
      city: cd.city,
      targetMembers: cd.targetMembers,
    }).returning();

    // Members
    for (const memberId of cd.members) {
      const role = memberId === cd.creatorId
        ? "creator"
        : (cd as any).memberRoles?.[memberId] ?? "member";
      await db.insert(circleMemberships).values({
        circleId: circle.id,
        userId: memberId,
        role,
      });
    }

    // Milestones
    for (const ms of cd.milestones) {
      await db.insert(circleMilestones).values({
        circleId: circle.id,
        title: ms.title,
        status: ms.status,
        sortOrder: ms.sortOrder,
      });
    }

    // Fund
    if ((cd as any).fund) {
      const fund = (cd as any).fund;
      await db.insert(circleFunds).values({
        circleId: circle.id,
        targetAmount: fund.targetAmount,
        raisedAmount: fund.raisedAmount,
        currency: "INR",
        isActive: true,
      });
    }

    // Circle update posts
    if ((cd as any).updates) {
      for (const update of (cd as any).updates) {
        await db.insert(posts).values({
          userId: cd.creatorId,
          appId: sevapremiApp.id,
          title: update.title,
          description: update.description,
          postType: "circle_update",
          visibility: "public",
          metadata: { circleId: circle.id, updateType: "progress" },
        });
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
