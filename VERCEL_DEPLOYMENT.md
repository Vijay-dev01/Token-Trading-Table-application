# Vercel Deployment Guide

## Overview

This guide will help you deploy the Token Trading Table application to Vercel. 

**Important Note:** Vercel doesn't support WebSocket servers directly. We'll deploy:
1. **Frontend (Next.js)** → Vercel ✅
2. **WebSocket Server** → Separate service (Railway, Render, etc.) ⚠️

---

## Step 1: Deploy Frontend to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel:**
   - Visit https://vercel.com
   - Sign up/Login with your GitHub account

2. **Import Project:**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Choose `Vijay-dev01/Token-Trading-Table-application`
   - Click "Import"

3. **Configure Project:**
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `.next` (auto-detected)
   - **Install Command:** `npm install` (auto-detected)

4. **Environment Variables:**
   Click "Environment Variables" and add:
   ```
   NEXT_PUBLIC_APP_URL=https://your-app-name.vercel.app
   NEXT_PUBLIC_WS_URL=https://your-ws-server.railway.app
   ```
   (Update these after you get the actual URLs)

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)
   - Your app will be live at: `https://your-app-name.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd /d/Personal/Task
   vercel
   ```

4. **Follow prompts:**
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No** (first time)
   - Project name? `token-trading-table` (or your choice)
   - Directory? `./` (default)
   - Override settings? **No**

5. **Set Environment Variables:**
   ```bash
   vercel env add NEXT_PUBLIC_APP_URL
   # Enter: https://your-app-name.vercel.app
   
   vercel env add NEXT_PUBLIC_WS_URL
   # Enter: https://your-ws-server.railway.app
   ```

6. **Redeploy with env vars:**
   ```bash
   vercel --prod
   ```

---

## Step 2: Deploy WebSocket Server

Since Vercel doesn't support WebSocket servers, deploy it separately:

### Option A: Railway (Recommended - Easy)

1. **Go to Railway:**
   - Visit https://railway.app
   - Sign up with GitHub

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Service:**
   - Add a new service
   - Select "Empty Service"
   - In settings, set:
     - **Start Command:** `node server.js`
     - **Port:** `3000` (or set PORT env var)

4. **Environment Variables:**
   ```
   NODE_ENV=production
   PORT=3000
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

5. **Deploy:**
   - Railway will auto-deploy
   - Get the public URL (e.g., `https://your-app.railway.app`)

6. **Update Vercel:**
   - Go back to Vercel dashboard
   - Update `NEXT_PUBLIC_WS_URL` to your Railway URL
   - Redeploy

### Option B: Render

1. **Go to Render:**
   - Visit https://render.com
   - Sign up with GitHub

2. **Create New Web Service:**
   - Click "New" → "Web Service"
   - Connect your GitHub repo

3. **Configure:**
   - **Name:** `token-trading-ws`
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Plan:** Free (or paid)

4. **Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Get the URL and update Vercel

### Option C: Heroku

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create App:**
   ```bash
   heroku create your-app-name-ws
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

5. **Set Config Vars:**
   ```bash
   heroku config:set NODE_ENV=production
   ```

---

## Step 3: Update Configuration

After deploying both services:

1. **Update Vercel Environment Variables:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Update `NEXT_PUBLIC_WS_URL` with your WebSocket server URL
   - Redeploy

2. **Update WebSocket Server CORS:**
   - In your WebSocket server (Railway/Render), update CORS to allow your Vercel domain:
   ```javascript
   cors: {
     origin: "https://your-app.vercel.app",
     methods: ['GET', 'POST'],
   }
   ```

---

## Step 4: Verify Deployment

1. **Check Frontend:**
   - Visit your Vercel URL
   - Verify the app loads

2. **Check WebSocket:**
   - Open browser console
   - Look for "WebSocket connected" message
   - Check connection status indicator

3. **Test Features:**
   - Token table loads
   - Real-time updates work
   - Search and sorting work
   - Charts display

---

## Troubleshooting

### Build Fails on Vercel

**Issue:** Build errors
**Solution:**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (Vercel uses 18.x by default)

### WebSocket Not Connecting

**Issue:** Connection status shows "Disconnected"
**Solution:**
- Verify `NEXT_PUBLIC_WS_URL` is set correctly
- Check WebSocket server is running
- Verify CORS settings allow your Vercel domain
- Check browser console for errors

### Environment Variables Not Working

**Issue:** Variables not accessible
**Solution:**
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding variables
- Check variable names match exactly

### Port Issues

**Issue:** WebSocket server port conflicts
**Solution:**
- Use environment variable `PORT` in server.js
- Railway/Render will provide PORT automatically
- Update server.js to use `process.env.PORT || 3000`

---

## Quick Deployment Checklist

- [ ] Vercel account created
- [ ] GitHub repo connected to Vercel
- [ ] Frontend deployed to Vercel
- [ ] WebSocket server deployed (Railway/Render)
- [ ] Environment variables set in Vercel
- [ ] CORS configured in WebSocket server
- [ ] Both services tested and working
- [ ] Public URLs verified

---

## Alternative: Simplified Deployment (No WebSocket Server)

If you want to deploy only to Vercel without a separate WebSocket server:

1. **Modify the app to work without WebSocket:**
   - The app already has mock data fallback
   - It will work but won't have real-time updates
   - Prices will update on page refresh

2. **Deploy to Vercel:**
   - Follow Step 1 above
   - Skip WebSocket server deployment
   - App will work with REST API only

---

## Cost Estimate

- **Vercel:** Free tier (Hobby plan) - Sufficient for this project
- **Railway:** Free tier with $5 credit/month
- **Render:** Free tier available
- **Total:** $0/month (free tiers)

---

## Support

If you encounter issues:
1. Check Vercel build logs
2. Check WebSocket server logs
3. Verify environment variables
4. Test locally first
5. Check browser console for errors

Good luck with your deployment! 🚀

