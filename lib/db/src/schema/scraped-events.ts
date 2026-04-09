import { pgTable, text, serial, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const scrapedEventsTable = pgTable("scraped_events", {
  id: serial("id").primaryKey(),
  sourceUrl: text("source_url").notNull(),
  rawText: text("raw_text").notNull(),
  datePublished: date("date_published").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertScrapedEventSchema = createInsertSchema(scrapedEventsTable).omit({ id: true, createdAt: true });
export type InsertScrapedEvent = z.infer<typeof insertScrapedEventSchema>;
export type ScrapedEvent = typeof scrapedEventsTable.$inferSelect;
