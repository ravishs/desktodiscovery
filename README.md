# Sowmya Shree — Executive Profile, Travel Atlas & DIY Arts (Next.js App Router)

Updated Next.js 14 (App Router + TypeScript + Tailwind CSS) application featuring:

1. **Navigation & Theme Toggle (`src/components/Navbar.tsx`)** — Light & Dark mode switcher (`localStorage` persisted) with routes for **Home**, **My Travel History**, **DIY Arts**, and **Contact**.
2. **Home (`/`)** — LinkedIn executive profile with profile photo frame (and instant local upload support), tagline (`Global mobility leader | Avid traveller ✈️ 🌍 ❄️ 🏔️ 🧭`), career timeline, and a dedicated paragraph highlighting your passion for travel and DIY crafts.
3. **My Travel History (`/travel-history`)** — Interactive *Desktodiscovery’s Travel Atlas (2013–2026)* updated with **Singapore** (`🇸🇬`, Southeast Asia) replacing Spain, plus all 34 countries, 95+ cities, yearly footprint chart, regional filter pills, Country Cards & Chronological Timeline views, and 3-slot couple photo memory uploader.
4. **DIY Arts (`/diy-arts`)** — Dedicated Coming Soon studio page showcasing upcoming home décor, travel keepsakes, and handmade crafts.
5. **Contact (`/contact`)** — Placeholder contact page and inquiry form.

## Updating Your Local Workspace (`~/Downloads/desktodiscovery`)

Extract this archive and copy its contents into `~/Downloads/desktodiscovery` (or replace the folder directly):

```bash
unzip -o sowmya-nextjs-portfolio-v2.zip
cp -R sowmya-nextjs-portfolio/* ~/Downloads/desktodiscovery/
cd ~/Downloads/desktodiscovery
npm install
npm run dev
```
