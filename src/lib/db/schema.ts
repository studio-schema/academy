import {
  pgTable,
  text,
  varchar,
  uuid,
  integer,
  timestamp,
  boolean,
  jsonb,
  primaryKey,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/* ============================================================
 * Enums
 * ============================================================ */
export const userRole = pgEnum("user_role", ["student", "instructor", "admin"]);
export const userTier = pgEnum("user_tier", ["free", "premium"]);
export const courseStatus = pgEnum("course_status", ["draft", "published", "archived"]);
export const lessonKind = pgEnum("lesson_kind", ["video", "mdx", "interactive"]);
export const resourceKind = pgEnum("resource_kind", [
  "prompt",
  "snippet",
  "hook",
  "setting",
  "download",
]);
export const themeId = pgEnum("theme_id", [
  "editorial",
  "mono-tech",
  "brutalist-editorial",
]);

/* ============================================================
 * Users
 * ============================================================ */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: varchar("clerk_id", { length: 64 }).notNull().unique(),
  email: text("email").notNull(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  role: userRole("role").notNull().default("student"),
  tier: userTier("tier").notNull().default("free"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/* ============================================================
 * Courses → Modules → Lessons → Resources
 * ============================================================ */
export const courses = pgTable("courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  summary: text("summary"),
  heroVideo: text("hero_video"),
  level: varchar("level", { length: 24 }),
  durationMin: integer("duration_min"),
  status: courseStatus("status").notNull().default("draft"),
  order: integer("order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const modules = pgTable("modules", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  slug: varchar("slug", { length: 64 }).notNull(),
  title: text("title").notNull(),
  summary: text("summary"),
  order: integer("order").notNull().default(0),
});

export const lessons = pgTable("lessons", {
  id: uuid("id").primaryKey().defaultRandom(),
  moduleId: uuid("module_id")
    .notNull()
    .references(() => modules.id, { onDelete: "cascade" }),
  slug: varchar("slug", { length: 64 }).notNull(),
  title: text("title").notNull(),
  kind: lessonKind("kind").notNull().default("mdx"),
  youtubeId: varchar("youtube_id", { length: 32 }),
  mdxPath: text("mdx_path"),
  durationSec: integer("duration_sec"),
  order: integer("order").notNull().default(0),
  publishedAt: timestamp("published_at", { withTimezone: true }),
});

export const resources = pgTable("resources", {
  id: uuid("id").primaryKey().defaultRandom(),
  lessonId: uuid("lesson_id")
    .notNull()
    .references(() => lessons.id, { onDelete: "cascade" }),
  kind: resourceKind("kind").notNull(),
  title: text("title").notNull(),
  body: text("body"),
  fileUrl: text("file_url"),
});

/* ============================================================
 * Progress / Notes / Bookmarks / Certificates / Enrollments
 * ============================================================ */
export const progress = pgTable(
  "progress",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    percent: integer("percent").notNull().default(0),
    lastSecond: integer("last_second").notNull().default(0),
    notesUpdatedAt: timestamp("notes_updated_at", { withTimezone: true }),
  },
  (t) => ({ pk: primaryKey({ columns: [t.userId, t.lessonId] }) })
);

export const notes = pgTable("notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id")
    .notNull()
    .references(() => lessons.id, { onDelete: "cascade" }),
  body: text("body"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const bookmarks = pgTable("bookmarks", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  lessonId: uuid("lesson_id")
    .notNull()
    .references(() => lessons.id, { onDelete: "cascade" }),
  secondInVideo: integer("second_in_video").notNull().default(0),
  label: text("label"),
});

export const certificates = pgTable("certificates", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  issuedAt: timestamp("issued_at", { withTimezone: true }).defaultNow().notNull(),
  hash: varchar("hash", { length: 64 }).notNull().unique(),
});

export const enrollments = pgTable("enrollments", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  courseId: uuid("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  tier: userTier("tier").notNull().default("free"),
  startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

/* ============================================================
 * Creator Marketplace
 * ============================================================ */
export const creators = pgTable("creators", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  handle: text("handle"),
  platform: varchar("platform", { length: 24 }).notNull().default("youtube"),
  url: text("url").notNull(),
  tags: jsonb("tags").$type<string[]>().default([]).notNull(),
  bio: text("bio"),
  avatarUrl: text("avatar_url"),
  affiliateUrl: text("affiliate_url"),
  featured: boolean("featured").notNull().default(false),
  free: boolean("free").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const creatorVideos = pgTable("creator_videos", {
  id: uuid("id").primaryKey().defaultRandom(),
  creatorId: uuid("creator_id")
    .notNull()
    .references(() => creators.id, { onDelete: "cascade" }),
  youtubeId: varchar("youtube_id", { length: 32 }).notNull(),
  title: text("title").notNull(),
  topic: varchar("topic", { length: 32 }),
  level: varchar("level", { length: 16 }),
  thumbnailUrl: text("thumbnail_url"),
  addedAt: timestamp("added_at", { withTimezone: true }).defaultNow().notNull(),
});

/* ============================================================
 * Carousels / Series / Case Studies
 * ============================================================ */
export interface SlideSpec {
  layout: string;
  heading?: string;
  body?: string;
  image?: string;
  caption?: string;
  meta?: Record<string, string>;
}

export const carousels = pgTable("carousels", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  title: text("title").notNull(),
  theme: themeId("theme").notNull().default("editorial"),
  slides: jsonb("slides").$type<SlideSpec[]>().notNull(),
  pngUrls: jsonb("png_urls").$type<string[]>().default([]).notNull(),
  mp4Url: text("mp4_url"),
  lottieUrl: text("lottie_url"),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const caseStudies = pgTable("case_studies", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectKey: varchar("project_key", { length: 64 }).notNull().unique(),
  title: text("title").notNull(),
  body: text("body"),
  heroAsset: text("hero_asset"),
  frameworks: jsonb("frameworks").$type<string[]>().default([]).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

/* ============================================================
 * Relations
 * ============================================================ */
export const coursesRelations = relations(courses, ({ many }) => ({
  modules: many(modules),
  enrollments: many(enrollments),
  certificates: many(certificates),
}));

export const modulesRelations = relations(modules, ({ one, many }) => ({
  course: one(courses, { fields: [modules.courseId], references: [courses.id] }),
  lessons: many(lessons),
}));

export const lessonsRelations = relations(lessons, ({ one, many }) => ({
  module: one(modules, { fields: [lessons.moduleId], references: [modules.id] }),
  resources: many(resources),
  progress: many(progress),
  notes: many(notes),
  bookmarks: many(bookmarks),
}));

export const resourcesRelations = relations(resources, ({ one }) => ({
  lesson: one(lessons, { fields: [resources.lessonId], references: [lessons.id] }),
}));

export const progressRelations = relations(progress, ({ one }) => ({
  user: one(users, { fields: [progress.userId], references: [users.id] }),
  lesson: one(lessons, { fields: [progress.lessonId], references: [lessons.id] }),
}));

export const creatorsRelations = relations(creators, ({ many }) => ({
  videos: many(creatorVideos),
}));

export const creatorVideosRelations = relations(creatorVideos, ({ one }) => ({
  creator: one(creators, { fields: [creatorVideos.creatorId], references: [creators.id] }),
}));
