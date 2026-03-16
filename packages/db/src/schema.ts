import { pgTable, text, serial, timestamp, uuid, boolean, jsonb, integer } from "drizzle-orm/pg-core";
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
  linkUrl: text("link_url"),
  postType: text("post_type").default("story").notNull(), // story, idea, event, etc.
  likesCount: integer("likes_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const comments = pgTable("comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  commentText: text("comment_text").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const likes = pgTable("likes", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").notNull().references(() => posts.id),
  userId: uuid("user_id").notNull().references(() => globalProfiles.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── Zod schemas ──

export const insertSubscriberSchema = createInsertSchema(subscribers).pick({ email: true });
export const insertInquirySchema = createInsertSchema(inquiries).omit({ id: true, createdAt: true });

export const insertGlobalProfileSchema = createInsertSchema(globalProfiles).omit({ createdAt: true, updatedAt: true });
export const updateGlobalProfileSchema = insertGlobalProfileSchema.partial().omit({ id: true, email: true });

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export const updateUserProfileSchema = insertUserProfileSchema.partial().omit({ userId: true, appId: true });

export const insertPostSchema = createInsertSchema(posts).omit({ id: true, createdAt: true, updatedAt: true, likesCount: true });
export const updatePostSchema = insertPostSchema.partial();

export const insertCommentSchema = createInsertSchema(comments).omit({ id: true, createdAt: true, updatedAt: true });
export const insertLikeSchema = createInsertSchema(likes).omit({ id: true, createdAt: true });

export const profileTypeEnum = z.enum(["entrepreneur", "investor", "student", "professional"]);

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

export type Post = typeof posts.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Like = typeof likes.$inferSelect;

export type InsertGlobalProfile = z.infer<typeof insertGlobalProfileSchema>;
export type UpdateGlobalProfile = z.infer<typeof updateGlobalProfileSchema>;
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UpdateUserProfile = z.infer<typeof updateUserProfileSchema>;

export type InsertPost = z.infer<typeof insertPostSchema>;
export type UpdatePost = z.infer<typeof updatePostSchema>;
export type InsertComment = z.infer<typeof insertCommentSchema>;
export type InsertLike = z.infer<typeof insertLikeSchema>;
