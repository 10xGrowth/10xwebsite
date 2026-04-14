import { pgTable, text, serial, timestamp, uuid, boolean, jsonb, integer, index, vector } from "drizzle-orm/pg-core";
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
  isPrimary: boolean("is_primary").default(false),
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
  parentPostId: uuid("parent_post_id"), // for threaded posts or shares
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
  sharesCount: integer("shares_count").default(0).notNull(),
  commentsCount: integer("comments_count").default(0).notNull(),
  responsesEnabled: boolean("responses_enabled").default(false).notNull(),
  responsesCount: integer("responses_count").default(0).notNull(),
  isJourney: boolean("is_journey").default(false).notNull(),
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
  description: text("description").notNull(),
  category: text("category").notNull(), // environment, education, health, sanitation, womens_empowerment, rural_development
  status: text("status").default("active").notNull(), // draft, active, completed, archived
  location: text("location"),
  state: text("state"),
  city: text("city"),
  targetMembers: integer("target_members"),
  imageUrl: text("image_url"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const circleMemberships = pgTable("circle_memberships", {
  id: uuid("id").defaultRandom().primaryKey(),
  circleId: uuid("circle_id").notNull().references(() => circles.id),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  role: text("role").default("member").notNull(), // creator, admin, member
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

// ── Relations ──
import { relations } from "drizzle-orm";

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  profile_type: one(profileTypes, {
    fields: [userProfiles.profileTypeId],
    references: [profileTypes.id],
  }),
}));
