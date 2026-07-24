import { sql } from "drizzle-orm";
import {
  check,
  doublePrecision,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const spots = pgTable("spots", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  bodyOfWater: text("body_of_water").notNull(),
  lat: doublePrecision("lat").notNull(),
  lon: doublePrecision("lon").notNull(),
  description: text("description").notNull(),
  accessNotes: text("access_notes"),
  rulesText: text("rules_text"),
  mooringFeeInfo: text("mooring_fee_info"),
  rentalInfo: text("rental_info"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const schools = pgTable("schools", {
  id: serial("id").primaryKey(),
  spotId: integer("spot_id")
    .notNull()
    .references(() => spots.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  lessonPricingInfo: text("lesson_pricing_info"),
  url: text("url"),
  phone: text("phone"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const reviewCategory = pgEnum("review_category", [
  "lesson",
  "rental",
  "mooring",
  "general",
]);

export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    spotId: integer("spot_id")
      .notNull()
      .references(() => spots.id, { onDelete: "cascade" }),
    // Better Auth owns the user table and arrives in milestone 3; the FK
    // constraint on user_id is added by that milestone's migration.
    userId: text("user_id").notNull(),
    rating: integer("rating").notNull(),
    body: text("body").notNull(),
    pricePaid: numeric("price_paid", { precision: 10, scale: 2 }),
    category: reviewCategory("category"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    check("reviews_rating_range", sql`${table.rating} BETWEEN 1 AND 5`),
  ],
);
