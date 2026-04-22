import { pgTable, text, serial, timestamp, uuid, boolean, jsonb, integer, index, vector, primaryKey, AnyPgColumn, numeric, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ── Existing tables ──

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Multi-app identity tables ──

export const apps = pgTable("apps", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  domain: text("domain"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const profileTypes = pgTable("profile_types", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  label: text("label").notNull(),
});

export const globalProfiles = pgTable("global_profiles", {
  id: uuid("id").primaryKey(), // matches auth.users.id
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  dateOfBirth: text("date_of_birth"),
  location: text("location"),
  isAdmin: boolean("is_admin").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  profileTypeId: uuid("profile_type_id").notNull().references(() => profileTypes.id),
  title: text("title").notNull(), // e.g. "Student of Technology"
  bio: text("bio"),
  organization: text("organization"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>(),
  publicId: text("public_id").unique(), // 8-char base62 stable URL token
  isPrimary: boolean("is_primary").default(false),
  featuredVolunteerAt: timestamp("featured_volunteer_at"),
  featuredDonorAt: timestamp("featured_donor_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const userAppMemberships = pgTable("user_app_memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  role: text("role").default("member"),
  joinedAt: timestamp("joined_at").defaultNow(),
});

// ── Community tables ──

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  parentPostId: uuid("parent_post_id").references((): AnyPgColumn => posts.id),
  relationshipType: text("relationship_type"), // solves, responds, forks, repost
  circleId: uuid("circle_id"), // FK to circles — managed in Supabase (circles defined after posts)
  title: text("title"),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  imageUrls: jsonb("image_urls").$type<string[]>().default([]),
  linkUrl: text("link_url"),
  postType: text("post_type").default("story").notNull(), // story, idea, event, knowledge, job, internship, fellowship, investment, solution, learning, problem
  likesCount: integer("likes_count").default(0).notNull(),
  // New columns
  visibility: text("visibility").default("public").notNull(), // public, private, draft, unlisted
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  profileTypeId: uuid("profile_type_id").references(() => profileTypes.id),
  userProfileId: uuid("user_profile_id").references(() => userProfiles.id),
  isCrossApp: boolean("is_cross_app").default(false).notNull(),
  slug: text("slug"),
  publicId: text("public_id").unique(), // 8-char base62 stable URL token
  sharesCount: integer("shares_count").default(0).notNull(),
  commentsCount: integer("comments_count").default(0).notNull(),
  responsesEnabled: boolean("responses_enabled").default(false).notNull(),
  responsesCount: integer("responses_count").default(0).notNull(),
  isJourney: boolean("is_journey").default(false).notNull(),
  problemStatus: text("problem_status"), // "open" | "solving" | "solved" — only for postType="problem"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const comments = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  commentText: text("comment_text").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const likes = pgTable("likes", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── New tables ──

export const postTypePermissions = pgTable("post_type_permissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  profileTypeId: uuid("profile_type_id").notNull().references(() => profileTypes.id),
  postType: text("post_type").notNull(),
});

export const shares = pgTable("shares", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id), // where it was shared
  createdAt: timestamp("created_at").defaultNow(),
});

export const bookmarks = pgTable("bookmarks", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Post responses table ──

export const postResponses = pgTable("post_responses", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => globalProfiles.id), // nullable for guest responses
  appId: uuid("app_id").notNull().references(() => apps.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  responseData: jsonb("response_data").$type<Record<string, unknown>>().default({}),
  status: text("status").default("pending").notNull(), // pending, confirmed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ── Journey tables ──

export const postJourneys = pgTable("post_journeys", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }).unique(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  stage: text("stage").default("draft").notNull(), // draft, active, in_progress, completed, archived
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const journeyUpdates = pgTable("journey_updates", {
  id: uuid("id").defaultRandom().primaryKey(),
  journeyId: uuid("journey_id").notNull().references(() => postJourneys.id, { onDelete: "cascade" }),
  stage: text("stage").notNull(),
  note: text("note").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Notifications table ──

export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  type: text("type").notNull(), // new_response, response_confirmed, journey_stage_change
  title: text("title").notNull(),
  body: text("body"),
  link: text("link"),
  isRead: boolean("is_read").default(false).notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Circles tables ──

export const circles = pgTable("circles", {
  id: uuid("id").defaultRandom().primaryKey(),
  appId: uuid("app_id").notNull().references(() => apps.id),
  creatorId: uuid("creator_id").notNull().references(() => globalProfiles.id),
  title: text("title").notNull(),
  slug: text("slug").unique(),
  description: text("description").notNull(),
  category: text("category").notNull(), // environment, education, health, sanitation, womens_empowerment, rural_development
  status: text("status").default("active").notNull(), // draft, active, completed, renewed, archived
  location: text("location"),
  state: text("state"),
  city: text("city"),
  targetMembers: integer("target_members"),
  imageUrl: text("image_url"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  primaryCategoryId: uuid("primary_category_id"), // FK to categories — managed in Supabase
  primaryLocationId: uuid("primary_location_id"), // FK to locations — managed in Supabase; nullable = virtual/global circle
  publicId: text("public_id").unique(), // 8-char base62 stable URL token
  startDate: timestamp("start_date"), // cycle start; null = no fixed schedule
  endDate: timestamp("end_date"),     // cycle end; null = open-ended
  parentCircleId: uuid("parent_circle_id"), // FK self-ref managed in Supabase; links renewed cycle to predecessor
  visibility: text("visibility").default("public").notNull(), // public, private
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const circleMemberships = pgTable("circle_memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  role: text("role").default("member").notNull(), // creator, admin, coordinator, member
  joinedAt: timestamp("joined_at").defaultNow(),
});

export const circleMilestones = pgTable("circle_milestones", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id),
  title: text("title").notNull(),
  description: text("description"),
  targetDate: text("target_date"),
  status: text("status").default("pending").notNull(), // pending, in_progress, completed
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const circleFunds = pgTable("circle_funds", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id),
  targetAmount: integer("target_amount").notNull(), // in smallest currency unit (paise)
  raisedAmount: integer("raised_amount").default(0).notNull(),
  currency: text("currency").default("INR").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const donations = pgTable("donations", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  amount: integer("amount").notNull(), // in smallest currency unit (paise)
  razorpayOrderId: text("razorpay_order_id"),
  razorpayPaymentId: text("razorpay_payment_id"),
  status: text("status").default("pending").notNull(), // pending, completed, failed, refunded
  createdAt: timestamp("created_at").defaultNow(),
});

export const userPoints = pgTable("user_points", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  action: text("action").notNull(), // circle_created, circle_joined, update_posted, milestone_completed, donation_made
  points: integer("points").notNull(),
  referenceId: uuid("reference_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const wallets = pgTable("wallets", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  balance: integer("balance").default(4).notNull(),
  plan: text("plan").default("free").notNull(), // free, tier1, tier2
  subscriptionStatus: text("subscription_status").default("active").notNull(), // active, past_due, canceled
  lastRefillAt: timestamp("last_refill_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});


export const walletTransactions = pgTable("wallet_transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  walletId: uuid("wallet_id").notNull().references(() => wallets.id),
  amount: integer("amount").notNull(), // negative for consumption, positive for top-up
  type: text("type").notNull(), // consumption, top-up, bonus, refund
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── AI Knowledge tables ──

export const aiKnowledge = pgTable("ai_knowledge", {
  id: uuid("id").defaultRandom().primaryKey(),
  appId: uuid("app_id").notNull().references(() => apps.id),
  sourceType: text("source_type").notNull(), // 'post', 'circle', 'page'
  sourceId: uuid("source_id").notNull(),
  content: text("content").notNull(),
  // Use 768 dimensions for Gemini text-embedding-004
  embedding: vector("embedding", { dimensions: 768 }), 
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  index('embeddingIndex').using('hnsw', table.embedding.op('vector_cosine_ops')),
]);

// ── Chat tables ──

export const chatSessions = pgTable("chat_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  title: text("title"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id").notNull().references(() => chatSessions.id, { onDelete: "cascade" }),
  role: text("role").notNull(), // "user" or "assistant"
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ── Taxonomy: Categories (self-referential tree) ──

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  parentId: uuid("parent_id"), // null = root; FK self-ref managed in Supabase
  slug: text("slug").notNull().unique(),
  label: text("label").notNull(),
  labelHi: text("label_hi"),
  icon: text("icon"),
  color: text("color"),
  level: integer("level").default(0).notNull(), // 0=root, 1=sub, 2=tertiary
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Taxonomy: Locations (self-referential hierarchy) ──

export const locations = pgTable("locations", {
  id: uuid("id").defaultRandom().primaryKey(),
  parentId: uuid("parent_id"), // null = root; FK self-ref managed in Supabase
  // type: country → state → district → subdistrict (block/taluka/tehsil/mandal) →
  //        gram_panchayat → village (rural) | municipal_corp → zone → ward → locality (urban)
  type: text("type").notNull(),
  name: text("name").notNull(),
  nameHi: text("name_hi"),
  code: text("code"), // ISO 3166 / Census code
  slug: text("slug"), // URL-safe; unique per (slug, parentId) — see index below
  tier: text("tier"), // "metro" | "city" | "town" | "village" — display grouping
  featured: boolean("featured").default(false).notNull(),
  lat: numeric("lat", { precision: 9, scale: 6 }),
  lng: numeric("lng", { precision: 10, scale: 6 }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  parentIdx: index("idx_locations_parent").on(table.parentId),
  typeIdx: index("idx_locations_type").on(table.type),
  slugParentUniq: uniqueIndex("uniq_locations_slug_parent").on(table.slug, table.parentId),
}));

// Pincodes are not hierarchical — one pincode can span multiple localities/wards.
// Store separately and link to the closest matching location (city or district level).
export const pincodes = pgTable("pincodes", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: text("code").notNull().unique(), // 6-digit India Post pincode
  primaryLocationId: uuid("primary_location_id").references(() => locations.id, { onDelete: "set null" }),
  officeName: text("office_name"), // India Post delivery office name
  districtName: text("district_name"), // denormalized for quick display / import validation
  stateName: text("state_name"),
  lat: numeric("lat", { precision: 9, scale: 6 }),
  lng: numeric("lng", { precision: 10, scale: 6 }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  codeIdx: index("idx_pincodes_code").on(table.code),
  locationIdx: index("idx_pincodes_location").on(table.primaryLocationId),
}));

// Junction: many localities can share a pincode and vice versa
export const pincodeLinkLocations = pgTable("pincode_link_locations", {
  pincodeId: uuid("pincode_id").notNull().references(() => pincodes.id, { onDelete: "cascade" }),
  locationId: uuid("location_id").notNull().references(() => locations.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.pincodeId, table.locationId] }),
}));

// ── Category & Location junction tables ──

export const circleCategories = pgTable("circle_categories", {
  circleId: uuid("circle_id").notNull().references(() => circles.id, { onDelete: "cascade" }),
  categoryId: uuid("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.circleId, table.categoryId] }),
}));

export const circleLocations = pgTable("circle_locations", {
  circleId: uuid("circle_id").notNull().references(() => circles.id, { onDelete: "cascade" }),
  locationId: uuid("location_id").notNull().references(() => locations.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.circleId, table.locationId] }),
}));

export const postCategories = pgTable("post_categories", {
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  categoryId: uuid("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.postId, table.categoryId] }),
}));

export const postLocations = pgTable("post_locations", {
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  locationId: uuid("location_id").notNull().references(() => locations.id, { onDelete: "cascade" }),
  isPrimary: boolean("is_primary").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.postId, table.locationId] }),
}));

// ── Tags (general, reusable across posts and circles) ──

export const tags = pgTable("tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  label: text("label").notNull(),
  kind: text("kind").default("general").notNull(), // general, skill, cause, topic
  useCount: integer("use_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const postTags = pgTable("post_tags", {
  postId: uuid("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").notNull().references(() => tags.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.postId, table.tagId] }),
}));

export const circleTags = pgTable("circle_tags", {
  circleId: uuid("circle_id").notNull().references(() => circles.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").notNull().references(() => tags.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.circleId, table.tagId] }),
}));

// ── Impact tracking ──

export const impactMetrics = pgTable("impact_metrics", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id, { onDelete: "cascade" }),
  milestoneId: uuid("milestone_id").references(() => circleMilestones.id),
  metricType: text("metric_type").notNull(), // beneficiaries_count, volunteer_hours, trees_planted, waste_kg, funds_distributed
  value: text("value").notNull(),
  unit: text("unit"),
  recordedDate: text("recorded_date"),
  proofUrl: text("proof_url"),
  notes: text("notes"),
  recordedBy: uuid("recorded_by").references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const milestoneProofs = pgTable("milestone_proofs", {
  id: uuid("id").defaultRandom().primaryKey(),
  milestoneId: uuid("milestone_id").notNull().references(() => circleMilestones.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // photo, video, document, link
  url: text("url").notNull(),
  storagePath: text("storage_path"),
  caption: text("caption"),
  uploadedBy: uuid("uploaded_by").notNull().references(() => globalProfiles.id),
  verifiedBy: uuid("verified_by").references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Follow graph ──

export const follows = pgTable("follows", {
  followerId: uuid("follower_id").notNull().references(() => globalProfiles.id, { onDelete: "cascade" }),
  targetType: text("target_type").notNull(), // user, circle, category, location
  targetId: uuid("target_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.followerId, table.targetType, table.targetId] }),
}));

// ── Changemaker Interviews tables ──

export const changemakerInterviews = pgTable("changemaker_interviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().unique().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  handle: text("handle").notNull().unique(),
  displayName: text("display_name").notNull(),
  tagline: text("tagline"),
  photoUrl: text("photo_url"),
  introVideoUrl: text("intro_video_url"),
  introVideoKind: text("intro_video_kind").default("embed").notNull(), // upload, embed
  locationText: text("location_text"),
  focusAreas: jsonb("focus_areas").$type<string[]>().default([]),
  isFeatured: boolean("is_featured").default(false).notNull(),
  visibility: text("visibility").default("draft").notNull(), // draft, public, unlisted
  summary: text("summary"), // reserved for future AI summary
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const interviewSections = pgTable("interview_sections", {
  id: uuid("id").defaultRandom().primaryKey(),
  interviewId: uuid("interview_id").notNull().references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // past, present, future, support_requested, support_offered, links, ama, custom
  title: text("title").notNull(),
  description: text("description"),
  position: integer("position").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const interviewEntries = pgTable("interview_entries", {
  id: uuid("id").defaultRandom().primaryKey(),
  sectionId: uuid("section_id").notNull().references(() => interviewSections.id, { onDelete: "cascade" }),
  title: text("title"),
  body: text("body"), // markdown
  kind: text("kind").default("text").notNull(), // text, video, audio, image, link, milestone
  startDate: text("start_date"),
  endDate: text("end_date"),
  position: integer("position").default(0).notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const interviewMedia = pgTable("interview_media", {
  id: uuid("id").defaultRandom().primaryKey(),
  entryId: uuid("entry_id").references(() => interviewEntries.id, { onDelete: "cascade" }),
  interviewId: uuid("interview_id").references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  kind: text("kind").notNull(), // image, video, audio, embed
  url: text("url").notNull(),
  storagePath: text("storage_path"),
  thumbnailUrl: text("thumbnail_url"),
  transcriptText: text("transcript_text"), // reserved for future transcription
  durationSec: integer("duration_sec"),
  position: integer("position").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interviewLinks = pgTable("interview_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  entryId: uuid("entry_id").references(() => interviewEntries.id, { onDelete: "cascade" }),
  interviewId: uuid("interview_id").references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  label: text("label"),
  iconUrl: text("icon_url"),
  position: integer("position").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interviewTags = pgTable("interview_tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  label: text("label").notNull(),
  kind: text("kind").default("focus_area").notNull(), // skill, cause, focus_area
  createdAt: timestamp("created_at").defaultNow(),
});

export const interviewTagMap = pgTable("interview_tag_map", {
  interviewId: uuid("interview_id").notNull().references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").notNull().references(() => interviewTags.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.interviewId, table.tagId] }),
}));

export const interviewAmaQuestions = pgTable("interview_ama_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  interviewId: uuid("interview_id").notNull().references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  askerId: uuid("asker_id").notNull().references(() => globalProfiles.id),
  question: text("question").notNull(),
  status: text("status").default("pending").notNull(), // pending, answered, hidden
  upvoteCount: integer("upvote_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  answeredAt: timestamp("answered_at"),
});

export const interviewAmaAnswers = pgTable("interview_ama_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  questionId: uuid("question_id").notNull().unique().references(() => interviewAmaQuestions.id, { onDelete: "cascade" }),
  interviewId: uuid("interview_id").notNull().references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  kind: text("kind").default("text").notNull(), // text, video, audio
  body: text("body"),
  mediaUrl: text("media_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const interviewAmaUpvotes = pgTable("interview_ama_upvotes", {
  questionId: uuid("question_id").notNull().references(() => interviewAmaQuestions.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.questionId, table.userId] }),
}));

export const interviewInvites = pgTable("interview_invites", {
  id: uuid("id").defaultRandom().primaryKey(),
  inviterId: uuid("inviter_id").notNull().references(() => globalProfiles.id),
  appId: uuid("app_id").notNull().references(() => apps.id),
  inviteeEmail: text("invitee_email").notNull(),
  inviteeName: text("invitee_name"),
  personalNote: text("personal_note"),
  token: text("token").notNull().unique(),
  status: text("status").default("pending").notNull(), // pending, accepted, expired, revoked
  acceptedInterviewId: uuid("accepted_interview_id").references(() => changemakerInterviews.id),
  expiresAt: timestamp("expires_at"),
  acceptedAt: timestamp("accepted_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const interviewVersions = pgTable("interview_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  interviewId: uuid("interview_id").notNull().references(() => changemakerInterviews.id, { onDelete: "cascade" }),
  changedBy: uuid("changed_by").notNull().references(() => globalProfiles.id),
  snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
  changeNote: text("change_note"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Post type constants ──

export const POST_TYPES = [
  "knowledge", "story", "idea", "event",
  "job", "internship", "fellowship", "investment",
  "solution", "learning", "problem", "circle_update",
] as const;

export type PostType = (typeof POST_TYPES)[number];

export const visibilityEnum = z.enum(["public", "private", "draft", "unlisted"]);

// ── Metadata Zod schemas per post type ──

export const knowledgeMetadataSchema = z.object({ tags: z.array(z.string()).optional() });
export const eventMetadataSchema = z.object({
  eventDate: z.string().optional(),
  eventLocation: z.string().optional(),
  registrationUrl: z.string().url().optional(),
});
export const jobMetadataSchema = z.object({
  company: z.string().optional(),
  role: z.string().optional(),
  location: z.string().optional(),
  salaryRange: z.string().optional(),
  jobType: z.string().optional(),
  deadline: z.string().optional(),
});
export const internshipMetadataSchema = z.object({
  company: z.string().optional(),
  role: z.string().optional(),
  duration: z.string().optional(),
  stipend: z.string().optional(),
  deadline: z.string().optional(),
});
export const fellowshipMetadataSchema = z.object({
  fundName: z.string().optional(),
  amount: z.string().optional(),
  applicationDeadline: z.string().optional(),
  eligibility: z.string().optional(),
});
export const investmentMetadataSchema = z.object({
  sector: z.string().optional(),
  stage: z.string().optional(),
  amountRange: z.string().optional(),
  contactEmail: z.string().email().optional(),
});
export const solutionMetadataSchema = z.object({
  problemStatement: z.string().optional(),
  solutionUrl: z.string().url().optional(),
  category: z.string().optional(),
});
export const learningMetadataSchema = z.object({
  resourceUrl: z.string().url().optional(),
  resourceType: z.string().optional(),
  difficulty: z.string().optional(),
});
export const problemMetadataSchema = z.object({
  domain: z.string().optional(),
  severity: z.string().optional(),
  status: z.enum(["open", "in-progress", "solved"]).optional(),
});

export const circleUpdateMetadataSchema = z.object({
  circleId: z.string().uuid(),
  milestoneId: z.string().uuid().optional(),
  updateType: z.enum(["progress", "announcement", "discussion"]).optional(),
});

export const postMetadataSchemas: Record<string, z.ZodType> = {
  knowledge: knowledgeMetadataSchema,
  story: z.object({}).passthrough(),
  idea: z.object({}).passthrough(),
  event: eventMetadataSchema,
  job: jobMetadataSchema,
  internship: internshipMetadataSchema,
  fellowship: fellowshipMetadataSchema,
  investment: investmentMetadataSchema,
  solution: solutionMetadataSchema,
  learning: learningMetadataSchema,
  problem: problemMetadataSchema,
  circle_update: circleUpdateMetadataSchema,
};

// ── Zod schemas ──

export const insertSubscriberSchema = createInsertSchema(subscribers).pick({ email: true });
export const insertInquirySchema = createInsertSchema(inquiries).omit({ id: true, createdAt: true });

export const insertGlobalProfileSchema = createInsertSchema(globalProfiles).omit({ createdAt: true, updatedAt: true });
export const updateGlobalProfileSchema = insertGlobalProfileSchema.partial().omit({ id: true, email: true });

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export const updateUserProfileSchema = insertUserProfileSchema.partial().omit({ userId: true, appId: true });

export const insertPostSchema = createInsertSchema(posts).omit({ id: true, createdAt: true, updatedAt: true, likesCount: true, sharesCount: true, commentsCount: true, responsesCount: true });
export const updatePostSchema = insertPostSchema.partial();

export const insertCommentSchema = createInsertSchema(comments).omit({ id: true, createdAt: true, updatedAt: true });
export const insertLikeSchema = createInsertSchema(likes).omit({ id: true, createdAt: true });
export const insertShareSchema = createInsertSchema(shares).omit({ id: true, createdAt: true });
export const insertBookmarkSchema = createInsertSchema(bookmarks).omit({ id: true, createdAt: true });
export const insertPostTypePermissionSchema = createInsertSchema(postTypePermissions).omit({ id: true });
export const insertChatSessionSchema = createInsertSchema(chatSessions).omit({ id: true, createdAt: true, updatedAt: true });
export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({ id: true, createdAt: true });

// ── Circle Zod schemas ──

export const insertCircleSchema = createInsertSchema(circles).omit({ id: true, createdAt: true, updatedAt: true });
export const updateCircleSchema = insertCircleSchema.partial();

export const insertCircleMembershipSchema = createInsertSchema(circleMemberships).omit({ id: true, joinedAt: true });
export const insertCircleMilestoneSchema = createInsertSchema(circleMilestones).omit({ id: true, createdAt: true });
export const updateCircleMilestoneSchema = insertCircleMilestoneSchema.partial();

export const insertCircleFundSchema = createInsertSchema(circleFunds).omit({ id: true, createdAt: true, raisedAmount: true });
export const insertDonationSchema = createInsertSchema(donations).omit({ id: true, createdAt: true });
export const insertUserPointsSchema = createInsertSchema(userPoints).omit({ id: true, createdAt: true });

export const insertWalletSchema = createInsertSchema(wallets).omit({ id: true, createdAt: true, updatedAt: true, lastRefillAt: true });

export const insertWalletTransactionSchema = createInsertSchema(walletTransactions).omit({ id: true, createdAt: true });

// ── Taxonomy Zod schemas ──

export const insertCategorySchema = createInsertSchema(categories).omit({ id: true, createdAt: true });
export const updateCategorySchema = insertCategorySchema.partial();
export const insertLocationSchema = createInsertSchema(locations).omit({ id: true, createdAt: true });
export const updateLocationSchema = insertLocationSchema.partial();
export const insertPincodeSchema = createInsertSchema(pincodes).omit({ id: true, createdAt: true });
export const updatePincodeSchema = insertPincodeSchema.partial();
export const insertPincodeLinkLocationSchema = createInsertSchema(pincodeLinkLocations).omit({ createdAt: true });

export const insertCircleCategorySchema = createInsertSchema(circleCategories).omit({ createdAt: true });
export const insertCircleLocationSchema = createInsertSchema(circleLocations).omit({ createdAt: true });
export const insertPostCategorySchema = createInsertSchema(postCategories).omit({ createdAt: true });
export const insertPostLocationSchema = createInsertSchema(postLocations).omit({ createdAt: true });

export const insertTagSchema = createInsertSchema(tags).omit({ id: true, createdAt: true, useCount: true });
export const insertPostTagSchema = createInsertSchema(postTags).omit({ createdAt: true });
export const insertCircleTagSchema = createInsertSchema(circleTags).omit({ createdAt: true });

export const insertImpactMetricSchema = createInsertSchema(impactMetrics).omit({ id: true, createdAt: true });
export const updateImpactMetricSchema = insertImpactMetricSchema.partial();
export const insertMilestoneProofSchema = createInsertSchema(milestoneProofs).omit({ id: true, createdAt: true });

export const insertFollowSchema = createInsertSchema(follows).omit({ createdAt: true });
export const followTargetTypeEnum = z.enum(["user", "circle", "category", "location"]);

export const locationTypeEnum = z.enum([
  // Rural chain
  "country", "state", "district", "subdistrict", "gram_panchayat", "village",
  // Urban chain
  "municipal_corp", "zone", "ward", "locality",
  // Legacy / generic
  "city", "town",
]);
export const tagKindEnum = z.enum(["general", "skill", "cause", "topic"]);

// ── Response / Journey / Notification Zod schemas ──

export const responseStatusEnum = z.enum(["pending", "confirmed", "cancelled"]);
export const journeyStageEnum = z.enum(["draft", "active", "in_progress", "completed", "archived"]);
export const notificationTypeEnum = z.enum(["new_response", "response_confirmed", "journey_stage_change"]);

export const insertPostResponseSchema = createInsertSchema(postResponses).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPostJourneySchema = createInsertSchema(postJourneys).omit({ id: true, createdAt: true, updatedAt: true });
export const insertJourneyUpdateSchema = createInsertSchema(journeyUpdates).omit({ id: true, createdAt: true });
export const insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
export const insertAiKnowledgeSchema = createInsertSchema(aiKnowledge).omit({ id: true, createdAt: true });

export const circleCategoryEnum = z.enum([
  "environment", "education", "health", "sanitation", "womens_empowerment", "rural_development",
]);
export const circleStatusEnum = z.enum(["draft", "active", "completed", "archived"]);
export const circleMemberRoleEnum = z.enum(["creator", "admin", "member"]);
export const milestoneStatusEnum = z.enum(["pending", "in_progress", "completed"]);

export const profileTypeEnum = z.enum([
  "entrepreneur", "investor", "student", "professional",
  "volunteer", "organizer", "donor", "ngo",
]);

// ── Changemaker Interviews Zod schemas ──

export const interviewVisibilityEnum = z.enum(["draft", "public", "unlisted"]);
export const interviewSectionKindEnum = z.enum([
  "past", "present", "future", "support_requested", "support_offered", "links", "ama", "custom",
]);
export const interviewEntryKindEnum = z.enum(["text", "video", "audio", "image", "link", "milestone"]);
export const interviewMediaKindEnum = z.enum(["image", "video", "audio", "embed"]);
export const interviewIntroVideoKindEnum = z.enum(["upload", "embed"]);
export const interviewTagKindEnum = z.enum(["skill", "cause", "focus_area"]);
export const interviewAmaStatusEnum = z.enum(["pending", "answered", "hidden"]);
export const interviewAmaAnswerKindEnum = z.enum(["text", "video", "audio"]);
export const interviewInviteStatusEnum = z.enum(["pending", "accepted", "expired", "revoked"]);

export const insertChangemakerInterviewSchema = createInsertSchema(changemakerInterviews).omit({
  id: true, createdAt: true, updatedAt: true, publishedAt: true, isFeatured: true,
});
export const updateChangemakerInterviewSchema = insertChangemakerInterviewSchema.partial().omit({
  userId: true, appId: true, handle: true,
});

export const insertInterviewSectionSchema = createInsertSchema(interviewSections).omit({
  id: true, createdAt: true, updatedAt: true,
});
export const updateInterviewSectionSchema = insertInterviewSectionSchema.partial().omit({ interviewId: true });

export const insertInterviewEntrySchema = createInsertSchema(interviewEntries).omit({
  id: true, createdAt: true, updatedAt: true,
});
export const updateInterviewEntrySchema = insertInterviewEntrySchema.partial().omit({ sectionId: true });

export const insertInterviewMediaSchema = createInsertSchema(interviewMedia).omit({ id: true, createdAt: true });
export const insertInterviewLinkSchema = createInsertSchema(interviewLinks).omit({ id: true, createdAt: true });
export const insertInterviewTagSchema = createInsertSchema(interviewTags).omit({ id: true, createdAt: true });
export const insertInterviewTagMapSchema = createInsertSchema(interviewTagMap).omit({ createdAt: true });

export const insertInterviewAmaQuestionSchema = createInsertSchema(interviewAmaQuestions).omit({
  id: true, createdAt: true, answeredAt: true, status: true, upvoteCount: true,
});
export const insertInterviewAmaAnswerSchema = createInsertSchema(interviewAmaAnswers).omit({
  id: true, createdAt: true, updatedAt: true,
});
export const insertInterviewAmaUpvoteSchema = createInsertSchema(interviewAmaUpvotes).omit({ createdAt: true });

export const insertInterviewInviteSchema = createInsertSchema(interviewInvites).omit({
  id: true, createdAt: true, acceptedAt: true, status: true, acceptedInterviewId: true,
});

export const insertInterviewVersionSchema = createInsertSchema(interviewVersions).omit({ id: true, createdAt: true });

// ── Types ──

export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Subscriber = typeof subscribers.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;

export type App = typeof apps.$inferSelect;
export type ProfileType = typeof profileTypes.$inferSelect;
export type GlobalProfile = typeof globalProfiles.$inferSelect;
export type UserProfile = typeof userProfiles.$inferSelect;
export type UserAppMembership = typeof userAppMemberships.$inferSelect;
export type Wallet = typeof wallets.$inferSelect;
export type WalletTransaction = typeof walletTransactions.$inferSelect;

export type Post = typeof posts.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Like = typeof likes.$inferSelect;
export type Share = typeof shares.$inferSelect;
export type Bookmark = typeof bookmarks.$inferSelect;
export type PostTypePermission = typeof postTypePermissions.$inferSelect;
export type ChatSession = typeof chatSessions.$inferSelect;
export type ChatMessage = typeof chatMessages.$inferSelect;

export type InsertGlobalProfile = z.infer<typeof insertGlobalProfileSchema>;
export type UpdateGlobalProfile = z.infer<typeof updateGlobalProfileSchema>;
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UpdateUserProfile = z.infer<typeof updateUserProfileSchema>;

export type InsertPost = z.infer<typeof insertPostSchema>;
export type UpdatePost = z.infer<typeof updatePostSchema>;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type InsertLike = z.infer<typeof insertLikeSchema>;
export type InsertShare = z.infer<typeof insertShareSchema>;
export type InsertBookmark = z.infer<typeof insertBookmarkSchema>;
export type InsertPostTypePermission = z.infer<typeof insertPostTypePermissionSchema>;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

// ── Circle types ──

export type Circle = typeof circles.$inferSelect;
export type CircleMembership = typeof circleMemberships.$inferSelect;
export type CircleMilestone = typeof circleMilestones.$inferSelect;
export type CircleFund = typeof circleFunds.$inferSelect;
export type Donation = typeof donations.$inferSelect;
export type UserPoint = typeof userPoints.$inferSelect;

export type InsertCircle = z.infer<typeof insertCircleSchema>;
export type UpdateCircle = z.infer<typeof updateCircleSchema>;
export type InsertCircleMembership = z.infer<typeof insertCircleMembershipSchema>;
export type InsertCircleMilestone = z.infer<typeof insertCircleMilestoneSchema>;
export type UpdateCircleMilestone = z.infer<typeof updateCircleMilestoneSchema>;
export type InsertCircleFund = z.infer<typeof insertCircleFundSchema>;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type InsertUserPoints = z.infer<typeof insertUserPointsSchema>;
export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type InsertWalletTransaction = z.infer<typeof insertWalletTransactionSchema>;

// ── Response / Journey / Notification types ──

export type PostResponse = typeof postResponses.$inferSelect;
export type PostJourney = typeof postJourneys.$inferSelect;
export type JourneyUpdate = typeof journeyUpdates.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
export type AiKnowledge = typeof aiKnowledge.$inferSelect;

export type InsertPostResponse = z.infer<typeof insertPostResponseSchema>;
export type InsertPostJourney = z.infer<typeof insertPostJourneySchema>;
export type InsertJourneyUpdate = z.infer<typeof insertJourneyUpdateSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type InsertAiKnowledge = z.infer<typeof insertAiKnowledgeSchema>;

// ── Taxonomy types ──

export type Category = typeof categories.$inferSelect;
export type Location = typeof locations.$inferSelect;
export type Pincode = typeof pincodes.$inferSelect;
export type PincodeLinkLocation = typeof pincodeLinkLocations.$inferSelect;
export type CircleCategory = typeof circleCategories.$inferSelect;
export type CircleLocation = typeof circleLocations.$inferSelect;
export type PostCategory = typeof postCategories.$inferSelect;
export type PostLocation = typeof postLocations.$inferSelect;
export type Tag = typeof tags.$inferSelect;
export type PostTag = typeof postTags.$inferSelect;
export type CircleTag = typeof circleTags.$inferSelect;
export type ImpactMetric = typeof impactMetrics.$inferSelect;
export type MilestoneProof = typeof milestoneProofs.$inferSelect;
export type Follow = typeof follows.$inferSelect;

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type UpdateLocation = z.infer<typeof updateLocationSchema>;
export type InsertPincode = z.infer<typeof insertPincodeSchema>;
export type UpdatePincode = z.infer<typeof updatePincodeSchema>;
export type InsertPincodeLinkLocation = z.infer<typeof insertPincodeLinkLocationSchema>;
export type InsertTag = z.infer<typeof insertTagSchema>;
export type InsertImpactMetric = z.infer<typeof insertImpactMetricSchema>;
export type InsertMilestoneProof = z.infer<typeof insertMilestoneProofSchema>;
export type InsertFollow = z.infer<typeof insertFollowSchema>;

// ── Changemaker Interviews types ──

export type ChangemakerInterview = typeof changemakerInterviews.$inferSelect;
export type InterviewSection = typeof interviewSections.$inferSelect;
export type InterviewEntry = typeof interviewEntries.$inferSelect;
export type InterviewMedia = typeof interviewMedia.$inferSelect;
export type InterviewLink = typeof interviewLinks.$inferSelect;
export type InterviewTag = typeof interviewTags.$inferSelect;
export type InterviewTagMap = typeof interviewTagMap.$inferSelect;
export type InterviewAmaQuestion = typeof interviewAmaQuestions.$inferSelect;
export type InterviewAmaAnswer = typeof interviewAmaAnswers.$inferSelect;
export type InterviewAmaUpvote = typeof interviewAmaUpvotes.$inferSelect;
export type InterviewInvite = typeof interviewInvites.$inferSelect;
export type InterviewVersion = typeof interviewVersions.$inferSelect;

export type InsertChangemakerInterview = z.infer<typeof insertChangemakerInterviewSchema>;
export type UpdateChangemakerInterview = z.infer<typeof updateChangemakerInterviewSchema>;
export type InsertInterviewSection = z.infer<typeof insertInterviewSectionSchema>;
export type UpdateInterviewSection = z.infer<typeof updateInterviewSectionSchema>;
export type InsertInterviewEntry = z.infer<typeof insertInterviewEntrySchema>;
export type UpdateInterviewEntry = z.infer<typeof updateInterviewEntrySchema>;
export type InsertInterviewMedia = z.infer<typeof insertInterviewMediaSchema>;
export type InsertInterviewLink = z.infer<typeof insertInterviewLinkSchema>;
export type InsertInterviewTag = z.infer<typeof insertInterviewTagSchema>;
export type InsertInterviewTagMap = z.infer<typeof insertInterviewTagMapSchema>;
export type InsertInterviewAmaQuestion = z.infer<typeof insertInterviewAmaQuestionSchema>;
export type InsertInterviewAmaAnswer = z.infer<typeof insertInterviewAmaAnswerSchema>;
export type InsertInterviewAmaUpvote = z.infer<typeof insertInterviewAmaUpvoteSchema>;
export type InsertInterviewInvite = z.infer<typeof insertInterviewInviteSchema>;
export type InsertInterviewVersion = z.infer<typeof insertInterviewVersionSchema>;

// ── Relations ──
import { relations } from "drizzle-orm";

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  profile_type: one(profileTypes, {
    fields: [userProfiles.profileTypeId],
    references: [profileTypes.id],
  }),
}));
