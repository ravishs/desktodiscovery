# Sowmya Shree — Portfolio & Travel Atlas

An interactive portfolio bringing together Sowmya’s global mobility career, travel history, creative interests, and contact details. Visitors enter through a password screen before viewing the site.

## Explore the site

- **Home** — A professional introduction, career summary, work experience, education, certifications, and areas of expertise.
- **Travel History** — Desktodiscovery’s travel atlas, covering trips from **2013 to 2026** across **34 countries** and more than **95 cities and regions**. Browse country cards or a chronological timeline, filter trips by year and region, and add personal photos to travel entries. The atlas can also export and import its album data.
- **DIY Arts** — A preview of the planned studio for handmade décor, travel keepsakes, and creative projects.
- **Contact** — Direct email and LinkedIn details, along with an inquiry form preview.

The navigation includes a light and dark appearance setting. Your chosen theme is saved in the browser.

## Run locally

From the project folder, install the dependencies and start the local site:

```bash
npm install
SITE_PASSWORD='choose-a-private-password' npm run dev
```

Open the local address printed in the terminal. The site asks for `SITE_PASSWORD` before showing portfolio pages. Set the same environment variable in Vercel for each deployment environment you want protected.

## Project structure

- `src/app/` contains the home, travel, DIY Arts, and contact pages.
- `src/components/` contains the shared navigation and interactive travel atlas.
- `src/data/` contains profile and travel information.
- `public/` contains images and other static assets used by the site.
