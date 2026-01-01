import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertBookingSchema,
  insertQuoteSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking routes (no auth required for now)
  app.post('/api/bookings', async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.json({ booking });
    } catch (error) {
      res.status(400).json({ error: 'Invalid booking data' });
    }
  });

  app.get('/api/bookings', async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json({ bookings });
    } catch (error) {
      res.status(500).json({ error: 'Server error' });
    }
  });

  // Quote routes
  app.post('/api/quotes', async (req, res) => {
    try {
      const quoteData = insertQuoteSchema.parse(req.body);
      const quote = await storage.createQuote(quoteData);
      res.json({ quote });
    } catch (error) {
      res.status(400).json({ error: 'Invalid quote data' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
