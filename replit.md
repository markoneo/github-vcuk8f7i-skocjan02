# Škocjan Shuttle - Project Documentation

## Overview
A shuttle booking service for transfers to/from Škocjan Caves in Slovenia. The application handles bookings, payments via Stripe, and user authentication.

## Project Architecture
- **Frontend**: React with TypeScript, React Router, Tailwind CSS
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL (migrated from Supabase to Neon)
- **Payment Processing**: Stripe integration
- **Email Service**: EmailJS for booking confirmations

## Recent Changes
- 2025-01-22: Successfully migrated from Bolt/Supabase to Replit environment
- 2025-01-22: Removed all Stripe payment integration as requested by user
- 2025-01-22: Implemented modern, minimalistic UI design with glass-card components
- 2025-01-22: Added comprehensive UNESCO World Heritage information section
- 2025-01-22: Updated to private shuttle service only (removed shared options)
- 2025-01-22: Added return trip pricing with 50% discount feature
- 2025-01-22: Created dynamic price calculator with booking summary
- 2025-01-22: Enhanced booking form with trip type selection and return scheduling
- 2025-01-22: Implemented smart pickup location system with city-specific options
- 2025-01-22: Successfully integrated EmailJS for automated booking notifications
- 2025-01-22: Added professional confirmation and error modals
- 2025-01-22: Created interactive Cave Map page with authentic topographical cave system image
- 2025-01-22: Fixed authentication issues causing blank page display
- 2025-01-22: Replaced SVG-based cave map with official topographical cave system image
- 2025-01-22: Added prominent cave ticket purchase links throughout application
- 2025-01-22: Integrated official Škocjan Caves ticketing system (park-skocjanske-jame.mojekarte.si)

## Migration Status
Currently migrating from Supabase to standard PostgreSQL with Drizzle ORM.
See `.local/state/replit/agent/progress_tracker.md` for detailed progress.

## Key Features
- Private shuttle bookings from multiple locations (Trieste, Ljubljana, Koper, Divača to Škocjan Caves)
- Return trip options with 50% discount
- Modern, minimalistic UI with UNESCO educational content
- Dynamic price calculator and booking summary
- User authentication and dashboard
- Email notifications for bookings
- Professional glass-card design system

## User Preferences
- Professional, concise communication
- Focus on security and robustness in server/client separation
- Modern, minimalistic UI design aesthetic
- Private shuttle service only (no shared options)
- Return trip discounts (50% off) for better value proposition