import { db } from "./db";
import {
  apps, profileTypes, postTypePermissions,
  circles, circleMemberships, circleMilestones,
  circleFunds, globalProfiles, userProfiles,
  userAppMemberships, posts, comments, likes,
  bookmarks, postResponses, wallets,
  changemakerInterviews, interviewSections, interviewEntries,
  interviewMedia, interviewLinks, interviewTags, interviewTagMap,
  interviewAmaQuestions, interviewAmaUpvotes,
} from "./schema";
import { eq, and, sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Starting Comprehensive Seed Process...");

  // 1. Truncate existing data (Clean slate)
  console.log("🧹 Truncating existing data...");
  const tables = [
    "interview_ama_upvotes", "interview_ama_answers", "interview_ama_questions",
    "interview_tag_map", "interview_tags", "interview_links", "interview_media",
    "interview_entries", "interview_sections", "interview_versions", "interview_invites",
    "changemaker_interviews",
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

  // 7. Changemaker Interviews
  console.log("🎙️ Seeding changemaker interviews...");

  const interviewTagSeeds = [
    { slug: "environment", label: "Environment", kind: "cause" },
    { slug: "education", label: "Education", kind: "cause" },
    { slug: "health", label: "Health", kind: "cause" },
    { slug: "womens-empowerment", label: "Women's Empowerment", kind: "cause" },
    { slug: "rural-development", label: "Rural Development", kind: "cause" },
    { slug: "sanitation", label: "Sanitation", kind: "cause" },
    { slug: "tech-for-good", label: "Tech for Good", kind: "cause" },
    { slug: "climate", label: "Climate", kind: "cause" },
    { slug: "mentorship", label: "Mentorship", kind: "skill" },
    { slug: "fundraising", label: "Fundraising", kind: "skill" },
    { slug: "policy", label: "Policy", kind: "skill" },
    { slug: "community-organizing", label: "Community Organizing", kind: "skill" },
  ];
  const tagIdMap: Record<string, string> = {};
  for (const tag of interviewTagSeeds) {
    const [row] = await db.insert(interviewTags).values(tag).returning();
    tagIdMap[tag.slug] = row.id;
  }

  // Demo featured interview for Ishani Nair (SevaPremi user, ngo+organizer)
  const demoUserId = "00000000-0000-0000-0000-000000000002";
  const sevapremiAppId = appMap["sevapremi"];

  const [demoInterview] = await db.insert(changemakerInterviews).values({
    userId: demoUserId,
    appId: sevapremiAppId,
    handle: "ishani-nair",
    displayName: "Ishani Nair",
    tagline: "Building circular economies in Bengaluru, one neighbourhood at a time.",
    photoUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ishani Nair",
    introVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    introVideoKind: "embed",
    locationText: "Bengaluru, Karnataka",
    focusAreas: ["Environment", "Community Organizing", "Rural Development"],
    isFeatured: true,
    visibility: "public",
    publishedAt: new Date(),
  }).returning();

  for (const slug of ["environment", "community-organizing", "rural-development"]) {
    await db.insert(interviewTagMap).values({ interviewId: demoInterview.id, tagId: tagIdMap[slug] });
  }

  const defaultSections = [
    { kind: "past", title: "The Past", description: "Where I come from and what shaped me.", position: 0 },
    { kind: "present", title: "The Present", description: "What I'm working on right now.", position: 1 },
    { kind: "future", title: "The Future", description: "Where I'm headed.", position: 2 },
    { kind: "support_requested", title: "Support I'm Looking For", description: "Ways the community can help.", position: 3 },
    { kind: "support_offered", title: "Support I Can Offer", description: "How I can help others.", position: 4 },
    { kind: "links", title: "Links", description: "Find me around the web.", position: 5 },
    { kind: "ama", title: "Ask Me Anything", description: "Open questions from the community.", position: 6 },
  ];
  const sectionIdByKind: Record<string, string> = {};
  for (const s of defaultSections) {
    const [row] = await db.insert(interviewSections).values({ interviewId: demoInterview.id, ...s }).returning();
    sectionIdByKind[s.kind] = row.id;
  }

  const demoEntries: Array<{ kind: string; title: string; body: string; position: number; startDate?: string; endDate?: string }> = [
    { kind: "past", title: "Founding Waste Warriors Collective", body: "In 2018 we started with five volunteers collecting segregated waste from three apartment complexes. Today we serve over 200 communities.", position: 0, startDate: "2018-01-01", endDate: "2020-12-31" },
    { kind: "past", title: "Walking the talk with panchayat leaders", body: "Two years in rural Karnataka building trust with local councils on sanitation.", position: 1, startDate: "2021-02-01", endDate: "2022-11-30" },
    { kind: "present", title: "Neighborhood composting hubs", body: "We are piloting five composting hubs in partnership with the BBMP. Looking for one more anchor resident per ward.", position: 0 },
    { kind: "future", title: "A million households by 2030", body: "Open-sourcing our playbook so any city can replicate the model.", position: 0 },
    { kind: "support_requested", title: "Intros to CSR heads", body: "We're raising ₹2Cr to fund 20 new composting hubs. Warm intros welcomed.", position: 0 },
    { kind: "support_offered", title: "Mentoring young founders", body: "Happy to spend 30 min with anyone starting a waste-management venture in India.", position: 0 },
  ];
  for (const e of demoEntries) {
    await db.insert(interviewEntries).values({
      sectionId: sectionIdByKind[e.kind],
      title: e.title,
      body: e.body,
      kind: "text",
      position: e.position,
      startDate: e.startDate,
      endDate: e.endDate,
    });
  }

  const demoLinks = [
    { url: "https://wastewarriors.example.org", label: "Waste Warriors Collective" },
    { url: "https://www.linkedin.com/in/ishani-nair", label: "LinkedIn" },
    { url: "https://twitter.com/ishani_nair", label: "Twitter / X" },
  ];
  for (let i = 0; i < demoLinks.length; i++) {
    await db.insert(interviewLinks).values({
      interviewId: demoInterview.id,
      url: demoLinks[i].url,
      label: demoLinks[i].label,
      position: i,
    });
  }

  // AMA questions from other users
  const amaSeeds = [
    { askerId: "00000000-0000-0000-0000-000000000006", question: "How did you convince the first apartment complex to join?", upvoteCount: 7 },
    { askerId: "00000000-0000-0000-0000-000000000014", question: "What's the biggest operational challenge with composting at ward level?", upvoteCount: 4 },
    { askerId: "00000000-0000-0000-0000-000000000008", question: "Are you hiring community organizers in Bengaluru?", upvoteCount: 2 },
  ];
  for (const q of amaSeeds) {
    const [row] = await db.insert(interviewAmaQuestions).values({
      interviewId: demoInterview.id,
      askerId: q.askerId,
      question: q.question,
      upvoteCount: q.upvoteCount,
    }).returning();
    // Seed corresponding upvote rows (the asker + N-1 others) so counts match a real dataset
    const upvoters = userIds.slice(0, q.upvoteCount);
    for (const u of upvoters) {
      try {
        await db.insert(interviewAmaUpvotes).values({ questionId: row.id, userId: u });
      } catch {}
    }
  }

  console.log("✅ Comprehensive Seeding Complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
