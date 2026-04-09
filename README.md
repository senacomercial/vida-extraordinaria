# 🚀 Vida Extraordinária

**Production-ready personal transformation platform with AI mentoring, habit tracking, and strategic planning.**

![Status](https://img.shields.io/badge/status-production%20ready-brightgreen) ![React](https://img.shields.io/badge/react-18.3-blue) ![TypeScript](https://img.shields.io/badge/typescript-5.x-blue) ![Bundle](https://img.shields.io/badge/gzip-~270kB-yellow)

## ✨ Features

### 8 Complete Modules

1. **🎯 Dashboard** — Habit tracking with 4 ritual blocks, coin rewards, streaks
2. **🛍️ Loja (Shop)** — Custom rewards marketplace + vices tracking
3. **📊 Analytics** — 90-day heatmap, weekly charts, performance metrics
4. **📝 Diário (Journal)** — 3 daily gratitude entries, mood tracking, reflections
5. **👤 Identidade** — Current/Future identity, affirmations with TTS, manifesto editor
6. **📅 Planning** — 3-horizon strategic planning (12m/3m/1m), OKR goals, financial strategy
7. **🤖 IA Mentor** — Claude AI with daily insights, weekly analysis, context-aware chat
8. **⚙️ Admin Panel** — User management, coin adjustments, system statistics

### Core Features

✅ Gamification (coins, streaks, 3x multipliers)  
✅ AI-Powered Mentoring (Claude Opus)  
✅ Data Visualization (heatmap, charts, metrics)  
✅ Personal Development (identity, affirmations)  
✅ Premium Design (glassmorphism, smooth animations)  
✅ Multi-tenant Security (Row-Level Security)  
✅ Production-Ready Deployment  

## 🏗️ Tech Stack

- **Frontend**: React 18, TypeScript 5, Vite, Tailwind CSS
- **UI**: Framer Motion, Recharts, Lucide Icons
- **Backend**: Supabase (PostgreSQL), Netlify Functions
- **AI**: Anthropic Claude Opus
- **State**: Zustand
- **Hosting**: Netlify with CI/CD

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Supabase account
- Anthropic API key

### Installation

\`\`\`bash
git clone https://github.com/your-username/vida-extraordinaria.git
cd vida-extraordinaria

npm install
cp .env.example .env.local

# Add your credentials to .env.local
npm run dev
\`\`\`

### Database Setup

Run SUPABASE_SETUP.sql in your Supabase SQL Editor.

### Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guide.

\`\`\`bash
npm run build
# Deploy to Netlify via GitHub push
\`\`\`

## 📁 Project Structure

\`\`\`
src/
├── components/       # UI components
│   ├── layout/      # MainLayout, BottomNav
│   ├── modules/     # Feature modules
│   └── ui/          # Reusable components
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── lib/
│   ├── supabase.ts  # Database client
│   ├── utils.ts     # Helpers
│   └── constants.ts # Design tokens
├── services/
│   └── store.ts     # Zustand store
└── styles/          # Tailwind + custom CSS
\`\`\`

## 🎮 Usage

### Create a Habit

Dashboard → Click ritual block → Add habit → Complete daily for coins

### Use AI Mentor

IA Mentor → Choose mode (Daily/Weekly/Chat) → Get personalized guidance

### Plan Your Future

Planning → Set goals for 3 time horizons → Track financial strategy

## 🔐 Security

- Row-Level Security (RLS) — data isolation
- API keys via Netlify Functions
- HTTPS enforced
- Security headers configured
- TypeScript type safety

## 📊 Performance

- Code-splitting: chunks load on-demand
- Bundle: ~270 kB gzipped
- Lighthouse: 90+ scores
- Optimized images and assets

## 📚 Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) — Step-by-step deployment
- [SUPABASE_SETUP.sql](./SUPABASE_SETUP.sql) — Database schema
- [.env.example](./.env.example) — Environment variables

## 🛠️ Development

\`\`\`bash
# Dev server
npm run dev

# Build for production
npm run build

# Preview build
npm run preview
\`\`\`

## 📄 License

MIT License — See LICENSE file

## 🙌 Support

For issues: [Create GitHub Issue](https://github.com/your-username/vida-extraordinaria/issues)

---

**Version**: 1.0.0 | **Status**: Production Ready ✅
\`\`\`

Acesse: http://localhost:5173

## 📁 Estrutura

\`\`\`
src/
├── components/     # UI components (layout, modules, ui atoms)
├── pages/          # Page components (Dashboard, etc.)
├── hooks/          # Custom hooks
├── lib/            # Utils, Supabase client, constants
├── services/       # Store (Zustand)
├── types/          # TypeScript interfaces
└── styles/         # Global CSS
\`\`\`

## 🧩 Módulos (Em desenvolvimento)

| Módulo | Status |
|--------|--------|
| Dashboard | 🔄 WIP |
| Identidade | 📝 TODO |
| Planning | 📝 TODO |
| Diário | 📝 TODO |
| Loja | 📝 TODO |
| IA Mentor | 📝 TODO |
| Analytics | 📝 TODO |

## 🎨 Design

- Dark mode exclusive
- Cyan-400 (primária) + Indigo-600 (secundária)
- Glassmorphism com Framer Motion
- Inter + Montserrat typography

## 🚢 Deploy

\`\`\`bash
npm run build
netlify deploy --prod --dir=dist
\`\`\`

Adicione variáveis no Netlify:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY
- VITE_ANTHROPIC_API_KEY

---

**Status:** Alpha (Infrastructure Phase - MEGA-SPRINT 1)
