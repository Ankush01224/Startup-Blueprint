import { pgTable, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const blueprints = pgTable("blueprints", {
  id: text().primaryKey(),
  idea: text().notNull(),
  blueprint: jsonb().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
