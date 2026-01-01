# Netlify Deployment Setup - Škocjan Caves Shuttle

## Files Created for Netlify
✅ `netlify.toml` - Build configuration
✅ `vite.config.netlify.ts` - Frontend-only Vite config  
✅ `_redirects` - SPA routing support

## GitHub Repository Setup

### 1. Push to GitHub
```bash
git add .
git commit -m "Add Netlify deployment configuration"
git push origin main
```

### 2. Netlify Dashboard Settings
1. Go to [netlify.com](https://netlify.com) and login
2. Click "New site from Git"
3. Choose your GitHub repository
4. Use these settings:

**Build Settings:**
- Branch: `main`
- Build command: `npm install && npx vite build --config vite.config.netlify.ts`  
- Publish directory: `dist`

**Environment Variables:**
- Key: `VITE_EMAILJS_PUBLIC_KEY`
- Value: `8U8OWM9sgXnf_lqCY`

### 3. Deploy
Click "Deploy site" - Netlify will build and deploy your application.

## What's Included in Deployment
- ✅ Complete booking form with EmailJS integration
- ✅ Smart pickup location system for all cities
- ✅ Modern UI with UNESCO information
- ✅ Return trip discounts and price calculator
- ✅ Professional confirmation modals
- ✅ Responsive design for all devices

## After Deployment
Your booking system will be live and customers can:
1. Select shuttle services from Trieste, Ljubljana, Koper, or Divača
2. Choose pickup locations (train stations, hotels, custom addresses)
3. Book one-way or return trips with 50% return discount
4. Submit bookings via email directly to skocjanshuttle@gmail.com

## Contact Information
The app displays your contact details:
- Email: skocjanshuttle@gmail.com
- WhatsApp: +386 70 832 530

## Troubleshooting
If build fails, check:
1. Environment variable is set correctly
2. Repository contains all necessary files
3. Build logs in Netlify dashboard for specific errors