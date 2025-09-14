import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, real, json, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  location: text("location"),
  language: text("language").default("en"),
});

// Soil health data
export const soilData = pgTable("soil_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  fieldName: text("field_name").notNull(),
  ph: real("ph").notNull(),
  moisture: real("moisture").notNull(),
  nitrogen: real("nitrogen").notNull(),
  phosphorus: real("phosphorus").notNull(),
  potassium: real("potassium").notNull(),
  organicMatter: real("organic_matter").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Crop recommendations
export const cropRecommendations = pgTable("crop_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  cropName: text("crop_name").notNull(),
  variety: text("variety"),
  yieldForecast: real("yield_forecast"),
  profitMargin: real("profit_margin"),
  sustainabilityScore: integer("sustainability_score"),
  plantingDate: timestamp("planting_date"),
  harvestDate: timestamp("harvest_date"),
  requiredInput: json("required_input"),
});

// Weather alerts
export const weatherAlerts = pgTable("weather_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  alertType: text("alert_type").notNull(),
  severity: text("severity").notNull(),
  message: text("message").notNull(),
  location: text("location"),
  validFrom: timestamp("valid_from"),
  validUntil: timestamp("valid_until"),
  isRead: boolean("is_read").default(false),
});

// Market prices
export const marketPrices = pgTable("market_prices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cropName: text("crop_name").notNull(),
  price: real("price").notNull(),
  unit: text("unit").default("per quintal"),
  market: text("market").notNull(),
  date: timestamp("date").defaultNow(),
  trend: text("trend"), // up, down, stable
});

// Disease detection
export const diseaseDetection = pgTable("disease_detection", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  imagePath: text("image_path"),
  detectedDisease: text("detected_disease"),
  confidence: real("confidence"),
  treatment: text("treatment"),
  severity: text("severity"),
  detectedAt: timestamp("detected_at").defaultNow(),
});

// Community posts
export const communityPosts = pgTable("community_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: text("category"),
  likes: integer("likes").default(0),
  replies: integer("replies").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Crop calendar events
export const cropCalendar = pgTable("crop_calendar", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  eventType: text("event_type").notNull(), // sowing, irrigation, fertilizer, harvest
  cropName: text("crop_name").notNull(),
  scheduledDate: timestamp("scheduled_date").notNull(),
  completed: boolean("completed").default(false),
  notes: text("notes"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  location: true,
  language: true,
});

export const insertSoilDataSchema = createInsertSchema(soilData).omit({
  id: true,
  lastUpdated: true,
});

export const insertCropRecommendationSchema = createInsertSchema(cropRecommendations).omit({
  id: true,
});

export const insertWeatherAlertSchema = createInsertSchema(weatherAlerts).omit({
  id: true,
});

export const insertMarketPriceSchema = createInsertSchema(marketPrices).omit({
  id: true,
  date: true,
});

export const insertDiseaseDetectionSchema = createInsertSchema(diseaseDetection).omit({
  id: true,
  detectedAt: true,
});

export const insertCommunityPostSchema = createInsertSchema(communityPosts).omit({
  id: true,
  likes: true,
  replies: true,
  createdAt: true,
});

export const insertCropCalendarSchema = createInsertSchema(cropCalendar).omit({
  id: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type SoilData = typeof soilData.$inferSelect;
export type CropRecommendation = typeof cropRecommendations.$inferSelect;
export type WeatherAlert = typeof weatherAlerts.$inferSelect;
export type MarketPrice = typeof marketPrices.$inferSelect;
export type DiseaseDetection = typeof diseaseDetection.$inferSelect;
export type CommunityPost = typeof communityPosts.$inferSelect;
export type CropCalendarEvent = typeof cropCalendar.$inferSelect;

// Additional types for frontend
export type WeatherForecast = {
  date: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  condition: string;
  icon: string;
};

export type CropComparison = {
  cropA: {
    name: string;
    yield: number;
    profit: number;
    sustainability: number;
    waterNeed: number;
  };
  cropB: {
    name: string;
    yield: number;
    profit: number;
    sustainability: number;
    waterNeed: number;
  };
};