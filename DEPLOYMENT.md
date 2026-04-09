# Deployment Guide - Vida Extraordinária

## Overview

Vida Extraordinária is a full-stack React application with Supabase backend and Netlify serverless functions for secure API integration.

## Prerequisites

- Node.js 18+ and npm
- Git account with GitHub
- Supabase account and project
- Netlify account
- Anthropic API key (Claude AI)

## Environment Variables

### Development (.env.local)

Create a `.env.local` file with:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ANTHROPIC_API_KEY=sk-ant-...
VITE_APP_NAME=Vida Extraordinária
VITE_APP_ENV=development
```

### Production (Netlify Environment Variables)

Configure in Netlify Dashboard → Site Settings → Build & Deploy → Environment:

```
ANTHROPIC_API_KEY=sk-ant-...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

## Step 1: Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Go to SQL Editor and run the SQL from `SUPABASE_SETUP.sql`
3. Copy your Project URL and Anon Key from Settings → API
4. Update `.env.local` with these values

### Enable RLS (Row Level Security)

All tables already have RLS policies configured in `SUPABASE_SETUP.sql`. Verify they're enabled:

- SQL Editor → Policies tab
- Ensure all policies are **enabled** for each table

## Step 2: GitHub Repository

1. Initialize git:
```bash
cd vida-extraordinaria
git init
git add .
git commit -m "Initial commit: Vida Extraordinária v1.0"
```

2. Create repository on GitHub (https://github.com/new)

3. Push to GitHub:
```bash
git remote add origin https://github.com/your-username/vida-extraordinaria.git
git branch -M main
git push -u origin main
```

## Step 3: Netlify Deployment

### Option A: Using Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Authenticate:
```bash
netlify login
```

3. Connect to GitHub:
```bash
netlify init
# Select "connect existing git repo"
# Choose your repository
```

4. Configure build settings:
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

### Option B: Using Netlify Dashboard

1. Go to https://netlify.com/drop
2. Click "New site from Git"
3. Choose GitHub and authorize
4. Select your repository
5. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Set Environment Variables

In Netlify Dashboard:

1. Site Settings → Build & Deploy → Environment
2. Add these variables:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key
   ```

## Step 4: Verify Deployment

After Netlify finishes building:

1. Visit your site URL (e.g., `https://vida-extraordinaria-app.netlify.app`)
2. Test authentication:
   - Create a new account
   - Verify email works with Supabase Auth
3. Test features:
   - Create a habit → Complete it → Check coins awarded
   - Create an affirmation → Use recitation mode
   - Send a message to the AI Mentor
   - Create a journal entry → Check mood and coins

## Step 5: Custom Domain (Optional)

1. In Netlify Dashboard → Site Settings → Domain management
2. Click "Add custom domain"
3. Configure DNS at your domain registrar to point to Netlify

## Monitoring & Logs

### Netlify Logs

```bash
netlify logs
```

### Function Logs

In Netlify Dashboard:
- Functions → `claude-mentor` → View logs

### Supabase Logs

In Supabase Dashboard:
- Database → Logs
- Realtime → View activity

## Troubleshooting

### "Cannot find module" errors

Solution: Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Key errors

- Verify `ANTHROPIC_API_KEY` is set in Netlify Environment variables
- Check it's a valid Claude API key (not OpenAI)
- Ensure it starts with `sk-ant-`

### Supabase auth not working

- Check RLS policies are enabled for `users` table
- Verify `VITE_SUPABASE_ANON_KEY` matches your Anon Key (not Service Role Key)
- Check CORS settings in Supabase

### Claude Mentor returns errors

- Check function logs: Netlify Dashboard → Functions
- Verify API key has Claude access
- Check rate limits aren't exceeded

## Performance Tips

1. **Bundle Size**: Code-splitting is already configured
   - Check: `npm run build` output shows multiple chunks
   
2. **Database Queries**: All have appropriate indexes
   - Indexed on: `user_id`, `habit_id`, `date`, `period`

3. **Caching**: Assets cache for 1 year, index.html uses no-cache
   - Configured in `netlify.toml`

## Security Checklist

- [ ] API keys never exposed in frontend code
- [ ] All RLS policies enabled in Supabase
- [ ] Custom domain configured (not .netlify.app)
- [ ] HTTPS enforced (automatic with Netlify)
- [ ] Environment variables not committed to git
- [ ] Security headers configured in netlify.toml

## Updating in Production

1. Make changes locally
2. Test: `npm run dev` and `npm run build`
3. Commit: `git commit -m "Your message"`
4. Push: `git push origin main`
5. Netlify auto-deploys within 1-2 minutes
6. Check deployment in Netlify Dashboard → Deploys

## Rollback

If deployment breaks:

1. In Netlify Dashboard → Deploys
2. Find the last working deployment
3. Click "Publish deploy"

## Getting Help

- Netlify Docs: https://docs.netlify.com
- Supabase Docs: https://supabase.com/docs
- Anthropic Docs: https://docs.anthropic.com
- React Docs: https://react.dev

## Architecture Overview

```
Frontend (Vite + React)
    ↓
Netlify Functions (Claude API calls)
    ↓
Anthropic Claude API
    
Frontend (Vite + React)
    ↓
Supabase Auth & Database
    ↓
PostgreSQL + Auth
```

---

**Deployment Status**: Ready for production
**Last Updated**: 2026-04-09
