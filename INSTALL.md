# FINAL STRIKE CLIENT - Installation Guide

## Quick Install

```bash
# 1. Navigate to your server
cd /var/www/final-strike

# 2. Backup existing client (if any)
mv client client.backup

# 3. Extract this package
unzip final-strike-client.zip
mv complete-client client

# 4. Install dependencies
cd client
npm install

# 5. Build for production
npm run build

# 6. Serve with your web server (nginx example)
# The built files are in /var/www/final-strike/client/dist
```

## Features Included

### 🎬 Cinematic Intro
- Pre-login intro video (public/videos/intro-cinematic.mp4)
- Post-login onboarding video (public/videos/onboarding-intro.mp4)
- Skip button, language selector

### 🌍 i18n - 9 Languages
- English (default), German, French, Spanish, Russian, Chinese, Portuguese, Polish, Turkish
- Auto-detects browser language
- Persists choice in localStorage

### 📄 Pages
- Login / Register
- World Selection
- Nation Creation (with onboarding intro)
- Command Center Dashboard

### 🎨 Design
- Military/cyberpunk theme
- Framer Motion animations
- Orbitron + Rajdhani fonts
- Green accent color (#22c55e)

## Backend API Requirements

The client expects these endpoints:

```
POST /api/auth/login      { username, password } -> { token, user }
POST /api/auth/register   { username, password } -> { token, user }
GET  /api/worlds          -> [{ id, name, playerCount, maxPlayers, status }]
POST /api/worlds/:id/nations { name, government } -> { nation }
```

## Development

```bash
npm run dev   # Start dev server on port 3000
npm run build # Build for production
```

## File Structure

```
client/
├── public/
│   └── videos/
│       ├── intro-cinematic.mp4  (pre-login, 27s)
│       └── onboarding-intro.mp4 (post-login, 24s)
├── src/
│   ├── components/
│   │   ├── CinematicIntro.tsx
│   │   └── OnboardingIntro.tsx
│   ├── i18n/
│   │   ├── translations.ts (all texts, 9 languages)
│   │   ├── useLanguage.ts (zustand hook)
│   │   └── index.ts
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── WorldSelect.tsx
│   │   ├── NationCreate.tsx
│   │   └── Dashboard.tsx
│   ├── stores/
│   │   └── authStore.ts
│   ├── services/
│   │   └── api.ts
│   ├── styles/
│   │   └── global.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```
