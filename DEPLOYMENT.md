# Deployment Guide - Škocjan Caves Shuttle Booking

## Current Status
Your application is fully functional and ready for deployment with:
- ✅ EmailJS integration working (service_k64n56r, template_w7qkor9)
- ✅ Frontend-only booking system (no database required)
- ✅ Responsive design with modern UI

## Deployment Options

### 1. Replit Deployments (Recommended - Easiest)
**Status**: ✅ Ready to deploy
- Click "Deploy" button in Replit
- Automatically handles full-stack applications
- Zero configuration needed
- SSL certificates included
- Custom domain support available

### 2. Netlify (Static Hosting)
**Status**: ⚠️ Requires modification

**Current Issue**: Netlify doesn't support the Express.js backend, but since your app primarily uses EmailJS and doesn't require a database, you can deploy a frontend-only version.

**To deploy on Netlify**:
1. Create a frontend-only build
2. Use these build settings:
   - Build command: `vite build`
   - Publish directory: `dist`
   - Environment variables: `VITE_EMAILJS_PUBLIC_KEY=8U8OWM9sgXnf_lqCY`

### 3. Vercel (Recommended for GitHub)
**Status**: ✅ Better for full-stack
- Import directly from GitHub
- Supports both frontend and serverless functions
- Automatic deployments on code changes

### 4. Railway/Render
**Status**: ✅ Full-stack support
- Simple deployment for Node.js applications
- Connect GitHub repository
- Environment variable support

## Quick Fix for Netlify

Since you want to use Netlify, the easiest solution is to:
1. Use **Replit Deployments first** (click Deploy button)
2. Then migrate to Netlify later if needed

Your application is production-ready and will work immediately with Replit Deployments.

## Environment Variables Needed
- `VITE_EMAILJS_PUBLIC_KEY=8U8OWM9sgXnf_lqCY`

## Contact Information in App
- Email: skocjanshuttle@gmail.com  
- WhatsApp: +386 70 832 530