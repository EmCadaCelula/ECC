import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Preorders for the book "Em Cada Célula".
 * Captures every form submission so the author can follow up.
 */
export const preorders = mysqlTable("preorders", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  format: mysqlEnum("format", ["livro", "ebook", "pack"]).default("livro").notNull(),
  quantity: int("quantity").default(1).notNull(),
  delivery: mysqlEnum("delivery", ["ctt", "doc79"]).default("ctt").notNull(),
  address: varchar("address", { length: 500 }),
  zipCode: varchar("zip_code", { length: 20 }),
  notes: text("notes"),
  total: int("total_cents").default(0).notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled"]).default("pending").notNull(),
  /** Stripe Checkout Session id used to start payment. */
  stripeSessionId: varchar("stripe_session_id", { length: 255 }),
  /** Stripe PaymentIntent id once payment succeeds. */
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }),
  /** Cached payment status for fast querying without hitting Stripe. */
  paymentStatus: varchar("payment_status", { length: 32 }),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Preorder = typeof preorders.$inferSelect;
export type InsertPreorder = typeof preorders.$inferInsert;

/**
 * Contact form submissions.
 */
export const contactMessages = mysqlTable("contact_messages", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = typeof contactMessages.$inferInsert;
