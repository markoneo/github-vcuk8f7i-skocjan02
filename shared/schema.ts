import { pgTable, text, serial, integer, boolean, timestamp, decimal, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Bookings table for shuttle reservations
export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  pickupLocation: text("pickup_location").notNull(),
  phoneNumber: text("phone_number").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  passengers: integer("passengers").notNull().default(1),
  vehicleType: text("vehicle_type").notNull(), // 'private' or 'shared'
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default('pending'), // 'pending', 'confirmed', 'cancelled'
  paymentMethod: text("payment_method"), // 'cash', 'bank_transfer', etc.
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Quotes table for custom quote requests
export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  address: text("address").notNull(),
  people: integer("people").notNull().default(1),
  date: text("date").notNull(),
  time: text("time").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  status: text("status").notNull().default('pending'), // 'pending', 'responded', 'cancelled'
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
});

export const insertQuoteSchema = createInsertSchema(quotes).omit({
  id: true,
  createdAt: true,
  status: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;
export type Quote = typeof quotes.$inferSelect;
