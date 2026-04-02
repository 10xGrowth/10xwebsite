import { db } from "./db";
import {
  apps, profileTypes, postTypePermissions,
  circles, circleMemberships, circleMilestones,
  circleFunds, globalProfiles, userProfiles,
  userAppMemberships, posts, comments, likes,
  bookmarks, postResponses, wallets,
} from "./schema";
import { eq, and, sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Starting Comprehensive Seed Process...");

  // 1. Truncate existing data (Clean slate)
  console.log("🧹 Truncating existing data...");
  const tables = [
    "comments", "likes", "bookmarks", "post_responses", "posts",
    "circle_milestones", "circle_funds", "circle_memberships", "circles",
    "user_app_memberships", "user_profiles", "global_profiles", "wallets", "wallet_transactions", "notifications", "chat_messages", "chat_sessions", "journey_updates", "post_journeys", "donations", "user_points"
  ];
  for (const table of tables) {
    try {
      await db.execute(sql.raw(`TRUNCATE TABLE "${table}" RESTART IDENTITY CASCADE`));
    } catch (e) {
      console.warn(`  ⚠️ Could not truncate table ${table}:`, (e as any).message);
    }
  }

  // 2. Ensure Apps Exist
  const appsToSeed = [
    { slug: "10xgrowth", name: "10xGrowth", domain: "10xgrowth.com" },
    { slug: "sasarjan", name: "SaSarjan", domain: "sasarjan.com" },
    { slug: "talentexcel", name: "TalentExcel", domain: "talentexcel.com" },
    { slug: "sevapremi", name: "SevaPremi", domain: "sevapremi.com" },
  ];

  const appMap: Record<string, string> = {};
  for (const app of appsToSeed) {
    let existing = await db.query.apps.findFirst({ where: eq(apps.slug, app.slug) });
    if (!existing) {
      [existing] = await db.insert(apps).values(app).returning();
      console.log(`  Created app: ${app.name}`);
    }
    appMap[app.slug] = existing!.id;
  }

  // 3. Ensure Profile Types Exist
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

  const typeMap: Record<string, string> = {};
  for (const type of typesToSeed) {
    let existing = await db.query.profileTypes.findFirst({ where: eq(profileTypes.slug, type.slug) });
    if (!existing) {
      [existing] = await db.insert(profileTypes).values(type).returning();
      console.log(`  Created profile type: ${type.label}`);
    }
    typeMap[type.slug] = existing!.id;
  }

  // 4. Seed 20 User Personas
  const personas = [
    { id: "00000000-0000-0000-0000-000000000001", name: "Aarav Mehta", email: "aarav@demo.com", city: "Mumbai", types: ["entrepreneur"], apps: ["10xgrowth", "talentexcel"] },
    { id: "00000000-0000-0000-0000-000000000002", name: "Ishani Nair", email: "ishani@demo.com", city: "Bangalore", types: ["ngo", "organizer"], apps: ["sasarjan", "sevapremi"] },
    { id: "00000000-0000-0000-0000-000000000003", name: "Karthik Raman", email: "karthik@demo.com", city: "Chennai", types: ["professional"], apps: ["talentexcel", "10xgrowth"] },
    { id: "00000000-0000-0000-0000-000000000004", name: "Ananya Iyer", email: "ananya@demo.com", city: "Pune", types: ["student"], apps: ["talentexcel", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000005", name: "Vikram Singh", email: "vikram@demo.com", city: "Delhi", types: ["investor"], apps: ["10xgrowth"] },
    { id: "00000000-0000-0000-0000-000000000006", name: "Sanya Kapoor", email: "sanya@demo.com", city: "Hyderabad", types: ["organizer", "volunteer"], apps: ["sevapremi", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000007", name: "Rahul Deshmukh", email: "rahul@demo.com", city: "Mumbai", types: ["professional", "entrepreneur"], apps: ["10xgrowth", "talentexcel"] },
    { id: "00000000-0000-0000-0000-000000000008", name: "Priyanka Das", email: "priyanka@demo.com", city: "Kolkata", types: ["volunteer", "donor"], apps: ["sevapremi", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000009", name: "Siddharth Sharma", email: "siddharth@demo.com", city: "Ahmedabad", types: ["entrepreneur"], apps: ["10xgrowth", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000010", name: "Meera Venkatesh", email: "meera@demo.com", city: "Chennai", types: ["ngo"], apps: ["sevapremi", "talentexcel"] },
    { id: "00000000-0000-0000-0000-000000000011", name: "Aditya Verma", email: "aditya@demo.com", city: "Indore", types: ["professional"], apps: ["talentexcel", "10xgrowth"] },
    { id: "00000000-0000-0000-0000-000000000012", name: "Sneha Reddy", email: "sneha@demo.com", city: "Hyderabad", types: ["student"], apps: ["talentexcel", "sevapremi"] },
    { id: "00000000-0000-0000-0000-000000000013", name: "Rohan Gupta", email: "rohan@demo.com", city: "Chandigarh", types: ["investor"], apps: ["10xgrowth", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000014", name: "Tanvi Shah", email: "tanvi@demo.com", city: "Mumbai", types: ["volunteer"], apps: ["sevapremi", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000015", name: "Arjun Malhotra", email: "arjun@demo.com", city: "Gurgaon", types: ["entrepreneur"], apps: ["10xgrowth", "talentexcel"] },
    { id: "00000000-0000-0000-0000-000000000016", name: "Divya Chauhan", email: "divya@demo.com", city: "Jaipur", types: ["ngo"], apps: ["sasarjan", "sevapremi"] },
    { id: "00000000-0000-0000-0000-000000000017", name: "Manish Pandey", email: "manish@demo.com", city: "Lucknow", types: ["professional"], apps: ["talentexcel"] },
    { id: "00000000-0000-0000-0000-000000000018", name: "Kavita Rao", email: "kavita@demo.com", city: "Bangalore", types: ["student"], apps: ["talentexcel", "10xgrowth"] },
    { id: "00000000-0000-0000-0000-000000000019", name: "Sameer Joshi", email: "sameer@demo.com", city: "Pune", types: ["organizer"], apps: ["sevapremi", "sasarjan"] },
    { id: "00000000-0000-0000-0000-000000000020", name: "Latika Murthy", email: "latika@demo.com", city: "Kochi", types: ["donor", "volunteer"], apps: ["sevapremi", "10xgrowth"] },
  ];

  const userIds: string[] = [];
  for (const p of personas) {
    userIds.push(p.id);
    console.log(`  Seeding user: ${p.name}`);
    await db.insert(globalProfiles).values({
      id: p.id,
      fullName: p.name,
      email: p.email,
      location: p.city,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.name}`,
    });

    // Membership and Profiles
    for (const appSlug of p.apps) {
      const appId = appMap[appSlug];
      await db.insert(userAppMemberships).values({ userId: p.id, appId });
      
      for (const typeSlug of p.types) {
        const ptId = typeMap[typeSlug];
        await db.insert(userProfiles).values({
          userId: p.id,
          appId,
          profileTypeId: ptId,
          title: `${p.name} - ${typeSlug.charAt(0).toUpperCase() + typeSlug.slice(1)}`,
          bio: `Passionate ${typeSlug} from ${p.city} working on impactful projects.`,
          isPrimary: p.types.indexOf(typeSlug) === 0,
        });
      }
    }

    // Wallets for 10xGrowth users
    if (p.apps.includes("10xgrowth")) {
      await db.insert(wallets).values({
        userId: p.id,
        balance: 10,
        plan: p.types.includes("investor") ? "tier2" : "free",
      });
    }
  }

  // 5. Seed ~150 Realistic Posts
  console.log("📝 Generating 150+ realistic posts...");

  const growthPosts = [
    { type: "story", title: "Scaling from 1 to 100 Customers", desc: "Our journey of finding product-market fit in the crowded CRM space." },
    { type: "idea", title: "AI-Powered Recycling Rewards", desc: "A concept for incentivizing home waste separation using computer vision." },
    { type: "fellowship", title: "Tech-for-Good Fellowship 2026", desc: "Seeking 10 founders building solutions for climate adaptation.", metadata: { fundName: "EcoVentures", amount: "₹50,00,000", applicationDeadline: "2026-06-01" } },
    { type: "investment", title: "Angel Round: CleanEnergy India", desc: "Raising $200k to expand our portable solar kits for rural schools.", metadata: { sector: "Energy", stage: "Seed", amountRange: "₹1Cr - ₹2Cr" } },
    { type: "knowledge", title: "The Zero-CAC Playbook", desc: "How we leveraged community-led growth to scale without paid ads.", metadata: { tags: ["Growth", "Marketing", "SaaS"] } },
  ];

  const innovationPosts = [
    { type: "solution", title: "Vertical Hydroponics in Slums", desc: "Providing fresh greens to urban poor using vertical pipes and solar pumps.", metadata: { category: "Urban Farming", problemStatement: "Food desert in high-density urban areas." } },
    { type: "problem", title: "Lack of E-Waste Collection in Tier 2 Cities", desc: "Toxic materials from electronics are ending up in local landfills.", metadata: { domain: "Environment", severity: "High" } },
    { type: "learning", title: "Circular Economy 101", desc: "A free course for small business owners to transition to circular models.", metadata: { resourceUrl: "https://example.com/circular", difficulty: "Beginner" } },
    { type: "story", title: "Turning Cigarette Butts into Toys", desc: "How our social enterprise repurposed 5 tons of plastic waste last year." },
  ];

  const talentPosts = [
    { type: "job", title: "FullStack Engineer (Next.js)", desc: "Help us build the next generation of social networking for good.", metadata: { company: "ImpactHub", role: "Dev", location: "Remote", salaryRange: "₹18L - ₹25L" } },
    { type: "internship", title: "Product Design Intern", desc: "3-month internship focused on user research for rural demographics.", metadata: { company: "Design4All", duration: "3 months", stipend: "₹25,000/mo" } },
    { type: "event", title: "Career Fair: Social Impact", desc: "Meet 50 companies looking for talent in the NGO and Social Enterprise sector.", metadata: { eventDate: "2026-05-15", eventLocation: "NESCO, Mumbai", registrationUrl: "https://fair.example.com" } },
    { type: "learning", title: "Webinar: High-Output Management", desc: "Transform your team's productivity with these battle-tested strategies.", metadata: { resourceType: "Webinar", difficulty: "Advanced" } },
  ];

  const sevaPosts = [
    { type: "circle_update", title: "1000 Liters of Water Saved", desc: "Our water conservation circle just hit its first major milestone!", metadata: { updateType: "announcement" } },
    { type: "event", title: "Weekend Literacy Workshop", desc: "Volunteers needed to teach basic numeracy to kids in OMR.", metadata: { eventDate: "2026-04-10", eventLocation: "Community Hall, Perungudi" } },
    { type: "idea", title: "Neighborhood Tool Library", desc: "Why buy when you can borrow? Let's start sharing drills, ladders, and saws." },
  ];

  const allPostTemplates = [
    ...growthPosts.map(p => ({ ...p, apps: ["10xgrowth"] })),
    ...innovationPosts.map(p => ({ ...p, apps: ["sasarjan"] })),
    ...talentPosts.map(p => ({ ...p, apps: ["talentexcel"] })),
    ...sevaPosts.map(p => ({ ...p, apps: ["sevapremi"] })),
  ];

  const postIds: string[] = [];
  for (let i = 0; i < 150; i++) {
    const template = allPostTemplates[i % allPostTemplates.length];
    const userIndex = (i * 7) % userIds.length;
    const userId = userIds[userIndex];
    const appSlug = template.apps[Math.floor(Math.random() * template.apps.length)];
    const appId = appMap[appSlug];

    const [post] = await db.insert(posts).values({
      userId,
      appId,
      title: `${template.title} #${i + 1}`,
      description: template.desc,
      postType: template.type as any,
      metadata: template.metadata || {},
      likesCount: Math.floor(Math.random() * 50),
      commentsCount: Math.floor(Math.random() * 10),
      visibility: "public",
      slug: `${template.title.toLowerCase().replace(/ /g, "-")}-${i}`,
    }).returning();
    
    postIds.push(post.id);
  }

  // 6. Interactions (Likes, Comments, Responses)
  console.log("💬 Adding social interactions...");
  for (let i = 0; i < 200; i++) {
    const userId = userIds[Math.floor(Math.random() * userIds.length)];
    const postId = postIds[Math.floor(Math.random() * postIds.length)];
    
    try {
      await db.insert(likes).values({ userId, postId });
    } catch {} // Ignore duplicate likes
  }

  for (let i = 0; i < 80; i++) {
    const userId = userIds[Math.floor(Math.random() * userIds.length)];
    const postId = postIds[Math.floor(Math.random() * postIds.length)];
    const comments_list = [
      "Great initiative! How can I help?",
      "Would love to know more about the timeline.",
      "This is exactly what the community needs right now.",
      "Interesting approach, have you considered the logistics of scaling this?",
      "Shared this with my network!",
      "I have some experience in this field, happy to mentor.",
      "Looking forward to the update!",
      "Does this require any prior experience?",
    ];
    
    await db.insert(comments).values({ 
      userId, 
      postId, 
      commentText: comments_list[i % comments_list.length] 
    });
  }

  // Job/Event Responses
  console.log("📩 Seeding application responses...");
  const actionablePosts = await db.query.posts.findMany({
    where: sql`post_type IN ('job', 'internship', 'event')`
  });

  for (const post of actionablePosts) {
    const responderUsers = userIds.sort(() => 0.5 - Math.random()).slice(0, 3);
    for (const responderId of responderUsers) {
      if (responderId === post.userId) continue;
      
      const user = personas.find(p => p.id === responderId);
      await db.insert(postResponses).values({
        postId: post.id,
        userId: responderId,
        appId: post.appId,
        name: user!.name,
        email: user!.email,
        phone: "+91 98765 43210",
        message: post.postType === 'event' ? "Registering for the event! Will be there with 2 friends." : "I am very interested in this opportunity. Please see my attached profile.",
        status: "pending",
      });
    }
  }

  console.log("✅ Comprehensive Seeding Complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
