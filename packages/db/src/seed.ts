import { db } from "./db";
import { INDIAN_DISTRICTS } from "./seed-data/districts";
import { MUMBAI_WARDS, BENGALURU_ZONES } from "./seed-data/urban-zones";
import {
  apps, profileTypes, postTypePermissions,
  circles, circleMemberships, circleMilestones,
  circleFunds, globalProfiles, userProfiles,
  userAppMemberships, posts, comments, likes,
  bookmarks, postResponses, wallets,
  changemakerInterviews, interviewSections, interviewEntries,
  interviewMedia, interviewLinks, interviewTags, interviewTagMap,
  interviewAmaQuestions, interviewAmaUpvotes,
  categories, locations,
  circleCategories, circleLocations, postCategories, postLocations,
} from "./schema";
import { eq, and, sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Starting Comprehensive Seed Process...");

  // 1. Truncate existing data (Clean slate)
  console.log("🧹 Truncating existing data...");
  const tables = [
    "follows", "milestone_proofs", "impact_metrics",
    "circle_tags", "post_tags", "tags",
    "post_locations", "circle_locations", "post_categories", "circle_categories",
    "interview_ama_upvotes", "interview_ama_answers", "interview_ama_questions",
    "interview_tag_map", "interview_tags", "interview_links", "interview_media",
    "interview_entries", "interview_sections", "interview_versions", "interview_invites",
    "changemaker_interviews",
    "comments", "likes", "bookmarks", "post_responses", "posts",
    "circle_milestones", "circle_funds", "circle_memberships", "circles",
    "user_app_memberships", "user_profiles", "global_profiles", "wallets", "wallet_transactions", "notifications", "chat_messages", "chat_sessions", "journey_updates", "post_journeys", "donations", "user_points",
    "pincode_link_locations", "pincodes", "locations", "categories",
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
    { slug: "startup", label: "Startup Founder" },
    { slug: "innovator", label: "Innovator" },
    { slug: "ngo-founder", label: "NGO Founder" },
    { slug: "ngo-staff", label: "NGO Staff" },
    { slug: "change-leader", label: "ChangeLeader" },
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
    } catch { } // Ignore duplicate likes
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
      } catch { }
    }
  }

  // 8. Seed Taxonomy: Categories + India Location Hierarchy
  console.log("🗂️ Seeding categories...");

  type CategorySeed = {
    slug: string; label: string; labelHi?: string;
    icon?: string; color?: string; sortOrder: number;
    children?: CategorySeed[];
  };

  const categoryTree: CategorySeed[] = [
    {
      slug: "environment", label: "Environment", labelHi: "पर्यावरण",
      icon: "Leaf", color: "#16a34a", sortOrder: 0,
      children: [
        {
          slug: "waste-management", label: "Waste Management", labelHi: "अपशिष्ट प्रबंधन", sortOrder: 0, children: [
            { slug: "waste-segregation", label: "Waste Segregation", labelHi: "कचरा पृथक्करण", sortOrder: 0 },
            { slug: "plastic-waste", label: "Plastic Waste", labelHi: "प्लास्टिक कचरा", sortOrder: 1 },
            { slug: "organic-waste", label: "Organic Waste", labelHi: "जैविक कचरा", sortOrder: 2 },
            { slug: "waste-collection", label: "Waste Collection Systems", labelHi: "कचरा संग्रह", sortOrder: 3 },
            { slug: "waste-awareness", label: "Awareness & Behaviour Change", labelHi: "जागरूकता", sortOrder: 4 },
            { slug: "bulk-waste", label: "Bulk Waste (Markets & Events)", labelHi: "थोक कचरा", sortOrder: 5 },
          ]
        },
        { slug: "water-conservation", label: "Water Conservation", labelHi: "जल संरक्षण", sortOrder: 1 },
        { slug: "air-quality", label: "Air Quality", labelHi: "वायु गुणवत्ता", sortOrder: 2 },
        { slug: "climate-action", label: "Climate Action", labelHi: "जलवायु कार्रवाई", sortOrder: 3 },
        { slug: "biodiversity", label: "Biodiversity", labelHi: "जैव विविधता", sortOrder: 4 },
        { slug: "renewable-energy", label: "Renewable Energy", labelHi: "नवीकरणीय ऊर्जा", sortOrder: 5 },
      ],
    },
    {
      slug: "education", label: "Education", labelHi: "शिक्षा",
      icon: "BookOpen", color: "#2563eb", sortOrder: 1,
      children: [
        { slug: "early-childhood", label: "Early Childhood", labelHi: "प्रारंभिक बचपन", sortOrder: 0 },
        {
          slug: "digital-literacy", label: "Digital Literacy", labelHi: "डिजिटल साक्षरता", sortOrder: 1, children: [
            { slug: "youth-digital-skills", label: "Youth Digital Skills", sortOrder: 0 },
            { slug: "elderly-digital-access", label: "Digital Access for Elderly", sortOrder: 1 },
            { slug: "rural-connectivity", label: "Rural Internet Connectivity", sortOrder: 2 },
          ]
        },
        { slug: "vocational-training", label: "Vocational Training", labelHi: "व्यावसायिक प्रशिक्षण", sortOrder: 2 },
        { slug: "adult-literacy", label: "Adult Literacy", labelHi: "वयस्क साक्षरता", sortOrder: 3 },
        { slug: "school-infrastructure", label: "School Infrastructure", labelHi: "स्कूल अवसंरचना", sortOrder: 4 },
        { slug: "girls-education", label: "Girls Education", labelHi: "बालिका शिक्षा", sortOrder: 5 },
      ],
    },
    {
      slug: "health", label: "Health", labelHi: "स्वास्थ्य",
      icon: "Heart", color: "#dc2626", sortOrder: 2,
      children: [
        {
          slug: "mental-health", label: "Mental Health", labelHi: "मानसिक स्वास्थ्य", sortOrder: 0, children: [
            { slug: "youth-mental-health", label: "Youth Mental Health", sortOrder: 0 },
            { slug: "community-wellbeing", label: "Community Wellbeing", sortOrder: 1 },
            { slug: "de-addiction", label: "De-addiction & Rehabilitation", sortOrder: 2 },
          ]
        },
        { slug: "nutrition", label: "Nutrition", labelHi: "पोषण", sortOrder: 1 },
        { slug: "maternal-health", label: "Maternal Health", labelHi: "मातृ स्वास्थ्य", sortOrder: 2 },
        { slug: "disability", label: "Disability", labelHi: "दिव्यांगजन", sortOrder: 3 },
        { slug: "preventive-care", label: "Preventive Care", labelHi: "निवारक देखभाल", sortOrder: 4 },
        { slug: "community-health", label: "Community Health", labelHi: "सामुदायिक स्वास्थ्य", sortOrder: 5 },
      ],
    },
    {
      slug: "sanitation", label: "Sanitation", labelHi: "स्वच्छता",
      icon: "Droplets", color: "#0891b2", sortOrder: 3,
      children: [
        { slug: "open-defecation-free", label: "Open Defecation Free", labelHi: "खुले में शौच मुक्त", sortOrder: 0 },
        { slug: "solid-waste", label: "Solid Waste Management", labelHi: "ठोस अपशिष्ट प्रबंधन", sortOrder: 1 },
        { slug: "menstrual-hygiene", label: "Menstrual Hygiene", labelHi: "मासिक धर्म स्वच्छता", sortOrder: 2 },
        { slug: "drinking-water", label: "Drinking Water", labelHi: "पेय जल", sortOrder: 3 },
        { slug: "sewage-treatment", label: "Sewage Treatment", labelHi: "सीवेज उपचार", sortOrder: 4 },
      ],
    },
    {
      slug: "womens-empowerment", label: "Women's Empowerment", labelHi: "महिला सशक्तिकरण",
      icon: "Users", color: "#7c3aed", sortOrder: 4,
      children: [
        { slug: "gender-based-violence", label: "Gender Based Violence", labelHi: "लिंग आधारित हिंसा", sortOrder: 0 },
        { slug: "womens-livelihoods", label: "Women's Livelihoods", labelHi: "महिला आजीविका", sortOrder: 1 },
        { slug: "legal-rights", label: "Legal Rights", labelHi: "कानूनी अधिकार", sortOrder: 2 },
        { slug: "womens-leadership", label: "Women's Leadership", labelHi: "महिला नेतृत्व", sortOrder: 3 },
        { slug: "self-help-groups", label: "Self Help Groups", labelHi: "स्वयं सहायता समूह", sortOrder: 4 },
      ],
    },
    {
      slug: "rural-development", label: "Rural Development", labelHi: "ग्रामीण विकास",
      icon: "Home", color: "#d97706", sortOrder: 5,
      children: [
        { slug: "agriculture", label: "Agriculture", labelHi: "कृषि", sortOrder: 0 },
        { slug: "rural-livelihoods", label: "Rural Livelihoods", labelHi: "ग्रामीण आजीविका", sortOrder: 1 },
        { slug: "village-infrastructure", label: "Village Infrastructure", labelHi: "ग्राम अवसंरचना", sortOrder: 2 },
        { slug: "digital-village", label: "Digital Village", labelHi: "डिजिटल गाँव", sortOrder: 3 },
        { slug: "tribal-welfare", label: "Tribal Welfare", labelHi: "जनजातीय कल्याण", sortOrder: 4 },
        { slug: "migration", label: "Migration & Displacement", labelHi: "प्रवासन", sortOrder: 5 },
      ],
    },
    {
      slug: "water-bodies", label: "Rivers, Oceans & Water Bodies", labelHi: "नदी, महासागर और जल स्रोत",
      icon: "Waves", color: "#0369a1", sortOrder: 6,
      children: [
        { slug: "river-conservation", label: "River Conservation", labelHi: "नदी संरक्षण", sortOrder: 0 },
        { slug: "ocean-health", label: "Ocean & Coastal Health", labelHi: "समुद्री स्वास्थ्य", sortOrder: 1 },
        { slug: "lakes-wetlands", label: "Lakes & Wetlands", labelHi: "झील और आर्द्रभूमि", sortOrder: 2 },
        { slug: "groundwater", label: "Groundwater Recharge", labelHi: "भूजल संरक्षण", sortOrder: 3 },
        { slug: "rainwater-harvesting", label: "Rainwater Harvesting", labelHi: "वर्षा जल संचयन", sortOrder: 4 },
      ],
    },
    {
      slug: "culture-knowledge", label: "Culture & Knowledge", labelHi: "संस्कृति और ज्ञान",
      icon: "Lightbulb", color: "#9333ea", sortOrder: 7,
      children: [
        { slug: "language-preservation", label: "Language Preservation", labelHi: "भाषा संरक्षण", sortOrder: 0 },
        { slug: "classical-arts", label: "Classical Arts", labelHi: "शास्त्रीय कलाएं", sortOrder: 1 },
        { slug: "folk-traditions", label: "Folk Traditions", labelHi: "लोक परंपराएं", sortOrder: 2 },
        { slug: "knowledge-sharing", label: "Knowledge Sharing", labelHi: "ज्ञान साझाकरण", sortOrder: 3 },
        { slug: "heritage-conservation", label: "Heritage Conservation", labelHi: "विरासत संरक्षण", sortOrder: 4 },
      ],
    },
  ];

  const categoryIdMap: Record<string, string> = {};

  async function insertCategory(cat: CategorySeed, parentId: string | undefined, level: number) {
    const [row] = await db.insert(categories).values({
      slug: cat.slug, label: cat.label, labelHi: cat.labelHi,
      icon: cat.icon, color: cat.color,
      parentId, level, sortOrder: cat.sortOrder,
    }).returning();
    categoryIdMap[cat.slug] = row.id;
    if (level === 0) console.log(`  Category: ${cat.label} (${(cat.children ?? []).length} sub-categories)`);
    for (const child of cat.children ?? []) {
      await insertCategory(child, row.id, level + 1);
    }
  }

  for (const root of categoryTree) {
    await insertCategory(root, undefined, 0);
  }

  console.log("🗺️ Seeding India location hierarchy...");

  // Slug helper
  function toSlug(name: string): string {
    return name.toLowerCase()
      .replace(/\s*\(.*?\)/g, '') // strip parenthetical notes like "(NCR)"
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  // Tier + featured lookup (drives navbar grouping)
  const METRO_CITIES = new Set(['Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Ahmedabad', 'Pune']);
  const FEATURED_CITIES = new Set(['Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Visakhapatnam', 'Patna', 'Vadodara', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot']);
  const FEATURED_TOWNS = new Set(['Varanasi', 'Amritsar', 'Jodhpur', 'Raipur', 'Kochi', 'Coimbatore', 'Mysuru', 'Guwahati', 'Dehradun', 'Chandigarh City', 'Ranchi', 'Srinagar', 'Thiruvananthapuram', 'Bhubaneswar', 'Leh']);

  function cityTier(name: string): string | null {
    if (METRO_CITIES.has(name)) return 'metro';
    if (FEATURED_CITIES.has(name)) return 'city';
    if (FEATURED_TOWNS.has(name)) return 'town';
    return null;
  }

  // India
  const [india] = await db.insert(locations).values({
    type: "country", name: "India", nameHi: "भारत", code: "IN", slug: "india",
  }).returning();

  type StateSeed = { name: string; nameHi: string; code: string; cities: { name: string; nameHi: string; slugOverride?: string }[] };

  const states: StateSeed[] = [
    {
      name: "Maharashtra", nameHi: "महाराष्ट्र", code: "IN-MH", cities: [
        { name: "Mumbai", nameHi: "मुंबई" }, { name: "Pune", nameHi: "पुणे" },
        { name: "Nagpur", nameHi: "नागपुर" }, { name: "Nashik", nameHi: "नासिक" },
        { name: "Aurangabad", nameHi: "औरंगाबाद" }, { name: "Kolhapur", nameHi: "कोल्हापुर" },
      ]
    },
    {
      name: "Karnataka", nameHi: "कर्नाटक", code: "IN-KA", cities: [
        { name: "Bengaluru", nameHi: "बेंगलुरु" }, { name: "Mysuru", nameHi: "मैसूरु" },
        { name: "Hubballi", nameHi: "हुब्बल्ली" }, { name: "Mangaluru", nameHi: "मंगलुरु" },
        { name: "Belagavi", nameHi: "बेलगावि" },
      ]
    },
    {
      name: "Tamil Nadu", nameHi: "तमिलनाडु", code: "IN-TN", cities: [
        { name: "Chennai", nameHi: "चेन्नई" }, { name: "Coimbatore", nameHi: "कोयम्बटूर" },
        { name: "Madurai", nameHi: "मदुरई" }, { name: "Tiruchirappalli", nameHi: "तिरुचिरापल्ली" },
        { name: "Salem", nameHi: "सेलम" },
      ]
    },
    {
      name: "Telangana", nameHi: "तेलंगाना", code: "IN-TS", cities: [
        { name: "Hyderabad", nameHi: "हैदराबाद" }, { name: "Warangal", nameHi: "वारंगल" },
        { name: "Karimnagar", nameHi: "करीमनगर" }, { name: "Nizamabad", nameHi: "निजामाबाद" },
      ]
    },
    {
      name: "Gujarat", nameHi: "गुजरात", code: "IN-GJ", cities: [
        { name: "Ahmedabad", nameHi: "अहमदाबाद" }, { name: "Surat", nameHi: "सूरत" },
        { name: "Vadodara", nameHi: "वडोदरा" }, { name: "Rajkot", nameHi: "राजकोट" },
        { name: "Bhavnagar", nameHi: "भावनगर" },
      ]
    },
    {
      name: "Rajasthan", nameHi: "राजस्थान", code: "IN-RJ", cities: [
        { name: "Jaipur", nameHi: "जयपुर" }, { name: "Jodhpur", nameHi: "जोधपुर" },
        { name: "Udaipur", nameHi: "उदयपुर" }, { name: "Ajmer", nameHi: "अजमेर" },
        { name: "Kota", nameHi: "कोटा" },
      ]
    },
    {
      name: "Uttar Pradesh", nameHi: "उत्तर प्रदेश", code: "IN-UP", cities: [
        { name: "Lucknow", nameHi: "लखनऊ" }, { name: "Kanpur", nameHi: "कानपुर" },
        { name: "Varanasi", nameHi: "वाराणसी" }, { name: "Agra", nameHi: "आगरा" },
        { name: "Prayagraj", nameHi: "प्रयागराज" }, { name: "Meerut", nameHi: "मेरठ" },
      ]
    },
    {
      name: "Madhya Pradesh", nameHi: "मध्य प्रदेश", code: "IN-MP", cities: [
        { name: "Bhopal", nameHi: "भोपाल" }, { name: "Indore", nameHi: "इंदौर" },
        { name: "Gwalior", nameHi: "ग्वालियर" }, { name: "Jabalpur", nameHi: "जबलपुर" },
      ]
    },
    {
      name: "West Bengal", nameHi: "पश्चिम बंगाल", code: "IN-WB", cities: [
        { name: "Kolkata", nameHi: "कोलकाता" }, { name: "Howrah", nameHi: "हावड़ा" },
        { name: "Durgapur", nameHi: "दुर्गापुर" }, { name: "Siliguri", nameHi: "सिलीगुड़ी" },
      ]
    },
    {
      name: "Kerala", nameHi: "केरल", code: "IN-KL", cities: [
        { name: "Thiruvananthapuram", nameHi: "तिरुवनंतपुरम" }, { name: "Kochi", nameHi: "कोच्चि" },
        { name: "Kozhikode", nameHi: "कोझिकोड" }, { name: "Thrissur", nameHi: "त्रिशूर" },
      ]
    },
    {
      name: "Andhra Pradesh", nameHi: "आंध्र प्रदेश", code: "IN-AP", cities: [
        { name: "Visakhapatnam", nameHi: "विशाखापट्टनम" }, { name: "Vijayawada", nameHi: "विजयवाड़ा" },
        { name: "Guntur", nameHi: "गुंटूर" }, { name: "Tirupati", nameHi: "तिरुपति" },
      ]
    },
    {
      name: "Punjab", nameHi: "पंजाब", code: "IN-PB", cities: [
        { name: "Ludhiana", nameHi: "लुधियाना" }, { name: "Amritsar", nameHi: "अमृतसर" },
        { name: "Jalandhar", nameHi: "जालंधर" }, { name: "Patiala", nameHi: "पटियाला" },
      ]
    },
    {
      name: "Haryana", nameHi: "हरियाणा", code: "IN-HR", cities: [
        { name: "Gurugram", nameHi: "गुरुग्राम" }, { name: "Faridabad", nameHi: "फरीदाबाद" },
        { name: "Panipat", nameHi: "पानीपत" }, { name: "Ambala", nameHi: "अंबाला" },
      ]
    },
    {
      name: "Bihar", nameHi: "बिहार", code: "IN-BR", cities: [
        { name: "Patna", nameHi: "पटना" }, { name: "Gaya", nameHi: "गया" },
        { name: "Bhagalpur", nameHi: "भागलपुर" }, { name: "Muzaffarpur", nameHi: "मुजफ्फरपुर" },
      ]
    },
    {
      name: "Odisha", nameHi: "ओडिशा", code: "IN-OR", cities: [
        { name: "Bhubaneswar", nameHi: "भुवनेश्वर" }, { name: "Cuttack", nameHi: "कटक" },
        { name: "Rourkela", nameHi: "राउरकेला" },
      ]
    },
    {
      name: "Jharkhand", nameHi: "झारखंड", code: "IN-JH", cities: [
        { name: "Ranchi", nameHi: "रांची" }, { name: "Jamshedpur", nameHi: "जमशेदपुर" },
        { name: "Dhanbad", nameHi: "धनबाद" },
      ]
    },
    {
      name: "Chhattisgarh", nameHi: "छत्तीसगढ़", code: "IN-CT", cities: [
        { name: "Raipur", nameHi: "रायपुर" }, { name: "Bhilai", nameHi: "भिलाई" },
        { name: "Bilaspur", nameHi: "बिलासपुर" },
      ]
    },
    {
      name: "Assam", nameHi: "असम", code: "IN-AS", cities: [
        { name: "Guwahati", nameHi: "गुवाहाटी" }, { name: "Silchar", nameHi: "सिलचर" },
        { name: "Dibrugarh", nameHi: "डिब्रूगढ़" },
      ]
    },
    {
      name: "Himachal Pradesh", nameHi: "हिमाचल प्रदेश", code: "IN-HP", cities: [
        { name: "Shimla", nameHi: "शिमला" }, { name: "Dharamshala", nameHi: "धर्मशाला" },
        { name: "Mandi", nameHi: "मंडी" },
      ]
    },
    {
      name: "Uttarakhand", nameHi: "उत्तराखंड", code: "IN-UT", cities: [
        { name: "Dehradun", nameHi: "देहरादून" }, { name: "Haridwar", nameHi: "हरिद्वार" },
        { name: "Roorkee", nameHi: "रुड़की" },
      ]
    },
    {
      name: "Goa", nameHi: "गोवा", code: "IN-GA", cities: [
        { name: "Panaji", nameHi: "पणजी" }, { name: "Margao", nameHi: "मडगाव" },
      ]
    },
    {
      name: "Manipur", nameHi: "मणिपुर", code: "IN-MN", cities: [
        { name: "Imphal", nameHi: "इंफाल" },
      ]
    },
    {
      name: "Meghalaya", nameHi: "मेघालय", code: "IN-ML", cities: [
        { name: "Shillong", nameHi: "शिलांग" },
      ]
    },
    {
      name: "Tripura", nameHi: "त्रिपुरा", code: "IN-TR", cities: [
        { name: "Agartala", nameHi: "अगरतला" },
      ]
    },
    // Union Territories
    {
      name: "Delhi", nameHi: "दिल्ली", code: "IN-DL", cities: [
        { name: "Delhi", nameHi: "दिल्ली", slugOverride: "delhi" }, { name: "Dwarka", nameHi: "द्वारका" },
        { name: "Rohini", nameHi: "रोहिणी" }, { name: "Noida (NCR)", nameHi: "नोएडा" },
      ]
    },
    {
      name: "Chandigarh", nameHi: "चंडीगढ़", code: "IN-CH", cities: [
        { name: "Chandigarh City", nameHi: "चंडीगढ़ शहर" },
      ]
    },
    {
      name: "Jammu & Kashmir", nameHi: "जम्मू और कश्मीर", code: "IN-JK", cities: [
        { name: "Srinagar", nameHi: "श्रीनगर" }, { name: "Jammu", nameHi: "जम्मू" },
      ]
    },
    {
      name: "Ladakh", nameHi: "लद्दाख", code: "IN-LA", cities: [
        { name: "Leh", nameHi: "लेह" },
      ]
    },
  ];

  const locationIdMap: Record<string, string> = { "IN": india.id };
  for (const state of states) {
    const [stateRow] = await db.insert(locations).values({
      parentId: india.id, type: "state",
      name: state.name, nameHi: state.nameHi, code: state.code,
      // no slug on states — slugs are only for city/town/village (featured nav destinations)
    }).returning();
    locationIdMap[state.code] = stateRow.id;

    for (const city of state.cities) {
      const tier = cityTier(city.name);
      const featured = tier !== null;
      const slug = city.slugOverride ?? toSlug(city.name);
      const [cityRow] = await db.insert(locations).values({
        parentId: stateRow.id, type: "city",
        name: city.name, nameHi: city.nameHi,
        slug, tier: tier ?? undefined, featured,
      }).returning();
      locationIdMap[`${state.code}:${city.name}`] = cityRow.id;
    }
    console.log(`  ${state.name}: ${state.cities.length} cities`);
  }

  // ── Featured villages (not in city list above) ────────────────────────────
  const featuredVillages: { name: string; nameHi: string; stateCode: string }[] = [
    { name: "Dholavira", nameHi: "धोलावीरा", stateCode: "IN-GJ" },
    { name: "Chitrakoot", nameHi: "चित्रकूट", stateCode: "IN-UP" },
    { name: "Majuli", nameHi: "माजुली", stateCode: "IN-AS" },
    { name: "Koraput", nameHi: "कोरापुट", stateCode: "IN-OR" },
    { name: "Sunderbans", nameHi: "सुंदरबन", stateCode: "IN-WB" },
    { name: "Anandpur Sahib", nameHi: "आनंदपुर साहिब", stateCode: "IN-PB" },
    { name: "Spiti Valley", nameHi: "स्पीति घाटी", stateCode: "IN-HP" },
    { name: "Hampi", nameHi: "हम्पी", stateCode: "IN-KA" },
    { name: "Alibag", nameHi: "अलीबाग", stateCode: "IN-MH" },
    { name: "Malegaon", nameHi: "मालेगांव", stateCode: "IN-MH" },
    { name: "Binsar", nameHi: "बिंसर", stateCode: "IN-UT" },
  ];
  for (const v of featuredVillages) {
    const parentId = locationIdMap[v.stateCode];
    if (!parentId) { console.warn(`  ⚠️  No state for village ${v.name}`); continue; }
    const [vRow] = await db.insert(locations).values({
      parentId, type: "village",
      name: v.name, nameHi: v.nameHi,
      slug: toSlug(v.name), tier: "village", featured: true,
    }).returning();
    locationIdMap[`${v.stateCode}:${v.name}`] = vRow.id;
  }
  console.log(`  ✓ ${featuredVillages.length} featured villages seeded`);

  // ── Districts ────────────────────────────────────────────────────────────────
  console.log("🗺️  Seeding districts...");
  let districtCount = 0;
  for (const [stateCode, districts] of Object.entries(INDIAN_DISTRICTS)) {
    const stateId = locationIdMap[stateCode];
    if (!stateId) { console.warn(`  ⚠️  No state ID for ${stateCode}`); continue; }
    if (districts.length === 0) continue;
    await db.insert(locations).values(
      districts.map((d) => ({
        parentId: stateId,
        type: "district" as const,
        name: d.name,
        nameHi: d.nameHi ?? null,
      }))
    );
    districtCount += districts.length;
  }
  console.log(`  ✓ ${districtCount} districts seeded`);

  // ── Urban zones & wards ──────────────────────────────────────────────────────
  console.log("🏙️  Seeding urban zones & wards...");
  const mumbaiCityId = locationIdMap["IN-MH:Mumbai"];
  if (mumbaiCityId) {
    await db.insert(locations).values(
      MUMBAI_WARDS.map((w) => ({
        parentId: mumbaiCityId,
        type: "ward" as const,
        name: w.name,
        nameHi: w.nameHi ?? null,
        slug: w.slug,
      }))
    );
    console.log(`  ✓ ${MUMBAI_WARDS.length} Mumbai wards`);
  }
  const bengaluruId = locationIdMap["IN-KA:Bengaluru"];
  if (bengaluruId) {
    await db.insert(locations).values(
      BENGALURU_ZONES.map((z) => ({
        parentId: bengaluruId,
        type: "zone" as const,
        name: z.name,
        slug: z.slug,
      }))
    );
    console.log(`  ✓ ${BENGALURU_ZONES.length} Bengaluru zones`);
  }
  console.log(`  ✓ ${Object.keys(locationIdMap).length + districtCount} total locations seeded`);

  // ── 9. Mumbai sample data — problems, circles, solutions ─────────────────
  console.log("🏙️ Seeding Mumbai sample data...");

  const mumbaiId = locationIdMap["IN-MH:Mumbai"];
  const sevaAppId = appMap["sevapremi"];

  // Sevapremi users available as circle creators / problem reporters
  const u = {
    tanvi: "00000000-0000-0000-0000-000000000014", // Tanvi Shah, Mumbai, volunteer
    sanya: "00000000-0000-0000-0000-000000000006", // Sanya Kapoor, Hyderabad, organizer+volunteer
    sameer: "00000000-0000-0000-0000-000000000019", // Sameer Joshi, Pune, organizer
    priya: "00000000-0000-0000-0000-000000000008", // Priyanka Das, Kolkata, volunteer+donor
    meera: "00000000-0000-0000-0000-000000000010", // Meera Venkatesh, Chennai, ngo
    sneha: "00000000-0000-0000-0000-000000000012", // Sneha Reddy, Hyderabad, student
    divya: "00000000-0000-0000-0000-000000000016", // Divya Chauhan, Jaipur, ngo
    latika: "00000000-0000-0000-0000-000000000020", // Latika Murthy, Kochi, donor+volunteer
    ishani: "00000000-0000-0000-0000-000000000002", // Ishani Nair, Bangalore, ngo+organizer
  };

  // Helper: insert a problem post + link to Mumbai + category
  async function seedProblem(opts: {
    userId: string; title: string; description: string;
    categorySlug: string; problemStatus: string; daysAgo: number;
  }) {
    const [post] = await db.insert(posts).values({
      userId: opts.userId, appId: sevaAppId,
      title: opts.title, description: opts.description,
      postType: "problem", problemStatus: opts.problemStatus as any,
      visibility: "public",
      slug: opts.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      createdAt: new Date(Date.now() - opts.daysAgo * 86400000),
    }).returning();
    await db.insert(postLocations).values({ postId: post.id, locationId: mumbaiId, isPrimary: true });
    const catId = categoryIdMap[opts.categorySlug];
    if (catId) await db.insert(postCategories).values({ postId: post.id, categoryId: catId, isPrimary: true });
    return post;
  }

  // Helper: insert a circle + memberships + link to Mumbai + category
  function toCircleSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
  }

  async function seedCircle(opts: {
    creatorId: string; title: string; description: string;
    category: string; status: string; targetMembers: number;
    members: string[]; milestones: { title: string; description: string; status: string }[];
    daysAgo: number;
  }) {
    const [circle] = await db.insert(circles).values({
      appId: sevaAppId, creatorId: opts.creatorId,
      title: opts.title, description: opts.description,
      slug: toCircleSlug(opts.title),
      category: opts.category as any, status: opts.status as any,
      location: "Mumbai, Maharashtra", state: "Maharashtra", city: "Mumbai",
      targetMembers: opts.targetMembers,
      primaryLocationId: mumbaiId,
      primaryCategoryId: categoryIdMap[opts.category] ?? undefined,
      createdAt: new Date(Date.now() - opts.daysAgo * 86400000),
    }).returning();
    // Creator membership
    await db.insert(circleMemberships).values({ circleId: circle.id, userId: opts.creatorId, role: "creator" });
    // Member memberships
    for (const memberId of opts.members) {
      await db.insert(circleMemberships).values({ circleId: circle.id, userId: memberId, role: "member" });
    }
    // Location & category junctions
    await db.insert(circleLocations).values({ circleId: circle.id, locationId: mumbaiId, isPrimary: true });
    const catId = categoryIdMap[opts.category];
    if (catId) await db.insert(circleCategories).values({ circleId: circle.id, categoryId: catId, isPrimary: true });
    // Milestones
    for (let i = 0; i < opts.milestones.length; i++) {
      const m = opts.milestones[i];
      await db.insert(circleMilestones).values({
        circleId: circle.id, title: m.title, description: m.description,
        status: m.status as any, sortOrder: i,
      });
    }
    return circle;
  }

  // ── Problems ───────────────────────────────────────────────────────────────

  const [p1, p2, p3, p4, p5] = await Promise.all([
    seedProblem({
      userId: u.tanvi,
      title: "Plastic waste and open dumping on Juhu Beach",
      description: "Every monsoon, thousands of tonnes of plastic and organic waste wash up or are dumped directly on Juhu and Versova beaches. Despite MCGM cleanups, the root cause — lack of segregated waste collection in nearby colonies — remains unaddressed. Tourists and local vendors leave behind styrofoam, bottles, and polythene bags that choke the shoreline and harm marine life.",
      categorySlug: "environment", problemStatus: "solving", daysAgo: 45,
    }),
    seedProblem({
      userId: u.meera,
      title: "High dropout rates among girls in Dharavi secondary schools",
      description: "Over 38% of girls in Dharavi do not complete secondary education due to early marriage, family financial pressure, and lack of sanitation facilities in schools. The area has 12 secondary schools but only 3 have functional girls' toilets. Dropout rates spike every year between grades 8 and 9.",
      categorySlug: "education", problemStatus: "solving", daysAgo: 60,
    }),
    seedProblem({
      userId: u.ishani,
      title: "Chronic air pollution from Chembur and Trombay industrial belt",
      description: "Residents of Chembur, Govandi, and Mankhurd face AQI levels consistently above 250 due to refineries, thermal power plants, and the Deonar garbage dumping ground. Respiratory disease hospitalisation in this belt is 3× the Mumbai average. Children under 12 are most affected. Local MPCB offices rarely respond to complaints.",
      categorySlug: "environment", problemStatus: "solving", daysAgo: 30,
    }),
    seedProblem({
      userId: u.divya,
      title: "No accessible mental health services in M-East Ward (Govandi, Mankhurd)",
      description: "M-East Ward, one of Mumbai's most deprived wards, has zero dedicated mental health clinics for its 700,000+ residents. The nearest NIMHANS-affiliated facility is over 18 km away. Suicide rates and substance abuse are rising, especially among young men aged 18–30 who returned from lockdown job losses.",
      categorySlug: "health", problemStatus: "open", daysAgo: 15,
    }),
    seedProblem({
      userId: u.sanya,
      title: "Open drains and seasonal flooding in Malvani and Malad West",
      description: "Malvani ward's primary drainage network was laid in 1978 and has never been upgraded. Every July–August, 6–8 feet of water floods homes, destroys small businesses, and causes outbreaks of leptospirosis. BMC has not acted despite 3 RTI applications. A coordinated community pressure campaign is needed.",
      categorySlug: "sanitation", problemStatus: "solved", daysAgo: 120,
    }),
  ]);

  console.log("  ✓ 5 Mumbai problems seeded");

  // ── Active Circles (Solving) ──────────────────────────────────────────────

  const c1 = await seedCircle({
    creatorId: u.tanvi, title: "Clean Juhu Circle",
    description: "We are a group of 40+ residents, students, and marine enthusiasts committed to ending plastic pollution on Juhu and Versova beaches. Our approach combines weekly cleanups, colony-level waste segregation drives, and advocacy with the MCGM's Solid Waste Management department to install more segregated bins on the coastline.",
    category: "environment", status: "active", targetMembers: 50,
    members: [u.sanya, u.latika, u.priya, u.sneha],
    milestones: [
      { title: "First community cleanup — Juhu Beach (North section)", description: "Organized 42 volunteers, collected 680 kg of waste in 4 hours.", status: "completed" },
      { title: "Partner with 10 coastal restaurants for no-plastic pledge", description: "Get 10 beachside vendors to switch to biodegradable packaging.", status: "completed" },
      { title: "Install 20 segregated waste bins on Juhu promenade", description: "Coordinating with MCGM Ward H/W for sanctioned bin placement.", status: "in_progress" },
      { title: "Launch colony-level composting pilot (5 housing societies)", description: "Train RWA volunteers and set up composting units.", status: "pending" },
    ],
    daysAgo: 40,
  });

  const c2 = await seedCircle({
    creatorId: u.meera, title: "Dharavi Learning Hub",
    description: "We run after-school tutoring, mentorship, and skill-building sessions for girls in grades 7–10 in Dharavi. Our community educators visit homes to address family concerns around continuing education. We also partner with local women's self-help groups to provide a safe study space and basic nutrition support on school days.",
    category: "education", status: "active", targetMembers: 30,
    members: [u.divya, u.tanvi, u.sneha, u.sameer],
    milestones: [
      { title: "Baseline assessment of 80 at-risk girls", description: "Survey family income, school attendance, and barriers to education.", status: "completed" },
      { title: "Set up study centre in Dharavi Sector 3 community hall", description: "Negotiate space, arrange furniture, and train 5 local educators.", status: "completed" },
      { title: "Enrol 50 girls into weekly tutoring sessions", description: "Active enrolment drive in progress.", status: "in_progress" },
      { title: "Advocate for MCGM to repair all school toilets in 3 months", description: "File formal complaint and follow-up with Ward Education Officer.", status: "pending" },
    ],
    daysAgo: 55,
  });

  const c3 = await seedCircle({
    creatorId: u.sameer, title: "Breathe Clean Mumbai",
    description: "Breathe Clean Mumbai uses citizen science to document air quality in the M-East Ward industrial belt. We deploy low-cost sensors, aggregate AQI data, and publish weekly reports that we submit to the Maharashtra Pollution Control Board and Maharashtra Environment Minister's office. We believe data-driven advocacy is the fastest path to enforceable action.",
    category: "environment", status: "active", targetMembers: 25,
    members: [u.ishani, u.priya, u.meera],
    milestones: [
      { title: "Deploy 8 low-cost air quality sensors across Chembur–Govandi belt", description: "Procure sensors and identify community volunteers to host them.", status: "completed" },
      { title: "Publish first monthly AQI report with source attribution", description: "Analyse 30 days of data and publish accessible citizen report.", status: "in_progress" },
      { title: "Submit formal complaint to MPCB with supporting data", description: "Legal review and submission with 500-signature petition.", status: "pending" },
    ],
    daysAgo: 28,
  });

  console.log("  ✓ 3 active circles seeded");

  // ── Completed Circle (Solved) ─────────────────────────────────────────────

  const c4 = await seedCircle({
    creatorId: u.sanya, title: "Malvani Drain-Free Circle",
    description: "Over 18 months, our circle coordinated 6 community townhalls, 3 RTI applications, and sustained media pressure that finally resulted in BMC awarding a ₹4.2 Cr contract to upgrade Malvani ward's primary drainage. Work completed in October 2025. Flooding in the ward reduced by 80% in the 2025 monsoon season.",
    category: "sanitation", status: "completed", targetMembers: 20,
    members: [u.tanvi, u.divya, u.latika],
    milestones: [
      { title: "Document flood-affected households and map drain network", description: "Field survey of 340 households, GIS mapping of 12 km of drain lines.", status: "completed" },
      { title: "File 3 RTI applications to BMC and receive responses", description: "RTIs filed under RTI Act 2005; all three responded within 30 days.", status: "completed" },
      { title: "Organise community townhall with local corporator", description: "200+ residents attended; media coverage in Maharashtra Times.", status: "completed" },
      { title: "BMC awards drainage upgrade contract (₹4.2 Cr)", description: "BMC tender awarded to contractor; work commenced.", status: "completed" },
      { title: "Monitor construction quality and handover", description: "Community oversight committee verified 94% work completion.", status: "completed" },
    ],
    daysAgo: 200,
  });

  console.log("  ✓ 1 completed circle seeded");

  // ── Link circles → problems (relationship_type = 'solves') ────────────────

  // Circle update posts that link circles to problems
  await db.insert(posts).values([
    {
      userId: u.tanvi, appId: sevaAppId,
      parentPostId: p1.id, relationshipType: "solves", circleId: c1.id,
      title: "Clean Juhu Circle is tackling the Juhu Beach plastic problem",
      description: "The Clean Juhu Circle was formed directly in response to the Juhu Beach plastic waste crisis. We have 40+ members and have already completed 2 major cleanups.",
      postType: "circle_update", visibility: "public",
    },
    {
      userId: u.meera, appId: sevaAppId,
      parentPostId: p2.id, relationshipType: "solves", circleId: c2.id,
      title: "Dharavi Learning Hub is addressing the school dropout problem",
      description: "Our circle has enrolled 35 girls into weekly tutoring and is working on getting MCGM to fix school sanitation. 3 girls who had dropped out have re-enrolled.",
      postType: "circle_update", visibility: "public",
    },
    {
      userId: u.sameer, appId: sevaAppId,
      parentPostId: p3.id, relationshipType: "solves", circleId: c3.id,
      title: "Breathe Clean Mumbai is documenting the Chembur air crisis",
      description: "We now have 8 AQI sensors running and have published our first data report. Filing with MPCB next week.",
      postType: "circle_update", visibility: "public",
    },
    {
      userId: u.sanya, appId: sevaAppId,
      parentPostId: p5.id, relationshipType: "solves", circleId: c4.id,
      title: "SOLVED: Malvani drains upgraded after 18 months of community advocacy",
      description: "The Malvani Drain-Free Circle successfully pressured BMC to upgrade the ward's drainage network. Flooding reduced 80% in 2025 monsoon. This problem is CLOSED.",
      postType: "circle_update", visibility: "public",
    },
  ]);

  // ── Solution Templates ────────────────────────────────────────────────────

  await db.insert(posts).values([
    {
      userId: u.ishani, appId: sevaAppId,
      title: "🧹 SOP: How to organise a coastal cleanup in Mumbai",
      description: `A step-by-step playbook for organising an effective beach or riverbank cleanup in Mumbai.\n\n**Before the event**\n- File an event notice with MCGM Ward office 7 days in advance\n- Book a municipal waste vehicle (MCGM helpline: 1916)\n- Recruit 20–60 volunteers via WhatsApp groups and college NSS units\n- Arrange materials: thick gloves, biodegradable bags, waste segregation labels\n\n**On the day**\n- Arrive 30 min early; divide volunteers into zones (50m each)\n- Segregate: plastics vs organics vs hazardous (e-waste, medicine)\n- Document weight and type of waste collected\n- Hand over to MCGM vehicle — obtain a receipt\n\n**After the event**\n- Post data to SevaPremi as a circle_update\n- Share photos and impact numbers on social media\n- Follow up with MCGM if bins/infrastructure need repair`,
      postType: "solution", visibility: "public",
      metadata: { templateFor: "coastal-cleanup", city: "Mumbai", estimatedVolunteers: "20-60", estimatedDuration: "4-6 hours" },
    },
    {
      userId: u.meera, appId: sevaAppId,
      title: "📚 Template: Community Education Drive for Dropout Prevention",
      description: `A reusable framework for reducing school dropout rates in urban slum communities.\n\n**Step 1 — Mapping (Week 1–2)**\n- Survey 50–100 households to identify at-risk children (age 10–16)\n- Map reasons: financial pressure, early marriage, school distance, safety\n\n**Step 2 — Build trust with families (Week 2–4)**\n- Partner with local women's SHGs or mahila mandals\n- Host one community meal + information session per week\n- Identify 3–5 local youth as "education champions"\n\n**Step 3 — Study centre setup (Week 3–5)**\n- Negotiate a community hall, shop room, or NGO space\n- Minimum: 20 sq meters, lighting, fans, 2 tables\n- Sourcing: apply to Rotary Club / local CSR for furniture grants\n\n**Step 4 — Enrolment and retention**\n- Set a 3-month target for each child\n- Weekly check-in with family; address barriers immediately\n- Celebrate milestones (exam results, attendance streaks) publicly\n\n**Estimated cost**: ₹800–₹1,200 per child per month for materials and educator stipend`,
      postType: "solution", visibility: "public",
      metadata: { templateFor: "education-dropout-prevention", targetAge: "10-16", costPerChild: "800-1200" },
    },
    {
      userId: u.sameer, appId: sevaAppId,
      title: "📊 Template: Citizen Air Quality Monitoring Campaign",
      description: `How to set up a community-led AQI monitoring network and turn data into policy action.\n\n**Sensors to use**\n- PurpleAir PA-II (₹15,000) or Plantower PMS5003-based DIY (₹3,000)\n- Deploy 1 sensor per 1–2 km² ideally\n- Host sensors with trusted community members who have power outlets\n\n**Data collection**\n- Use AirGradient or ThingSpeak for free dashboards\n- Record hourly PM2.5, PM10, NO₂ if possible\n- Keep a Google Sheet log with geo-coordinates and timestamps\n\n**Publishing reports**\n- Monthly PDF report with charts, hotspot maps, trend analysis\n- Plain-language summary in Hindi + regional language\n- Share with MPCB, district collector office, and local press\n\n**Escalation path**\n1. Formal complaint to MPCB (online: mpcb.gov.in)\n2. RTI to understand action taken\n3. Media pitch with data if MPCB silent after 60 days\n4. PIL if necessary (contact National Green Tribunal help desk)`,
      postType: "solution", visibility: "public",
      metadata: { templateFor: "air-quality-monitoring", minSensors: 4, costRange: "₹12,000–₹60,000" },
    },
  ]);

  // Link solution template posts to Mumbai location
  const solutionPosts = await db.query.posts.findMany({
    where: sql`app_id = ${sevaAppId} AND post_type = 'solution' AND user_id IN (${u.ishani}, ${u.meera}, ${u.sameer})`,
  });
  for (const sp of solutionPosts) {
    await db.insert(postLocations).values({ postId: sp.id, locationId: mumbaiId, isPrimary: true }).onConflictDoNothing();
  }

  console.log("  ✓ 3 solution templates seeded");
  console.log("  ✓ Mumbai sample data complete (5 problems · 4 circles · 3 solution templates)");

  console.log("✅ Comprehensive Seeding Complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
