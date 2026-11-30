# 3M2A EduCenter — Landing Page & Store Portal

Official public landing page and Google Play Store web portal for **3M2A EduCenter**, built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Features

- **Bilingual UI (English & Arabic):** Instant `EN` / `AR` switcher with automatic `LTR` / `RTL` layout direction and tailored typography (`Poppins` & `Cairo`).
- **Live Backend Integration (`Website-v1`):**
  - Active Promotional Banners (`/v1/Banners/Active`)
  - Center Branding, Working Hours, Phones & Locations (`/v1/CenterSettings/website`, `/v1/SocialMediaLinks/website`)
  - About Us Showcase (`/v1/AboutUs/website`)
  - Team / Instructors Showcase (`/v1/OurTeams/GetAll`)
  - Frequently Asked Questions (`/v1/FAQ/website/GetAll`)
  - Direct Contact & Support Form (`/v1/ContactUs/Create`)
- **Google Play Store Required Pages:**
  - `/privacy-policy` — Privacy Policy (`/v1/PrivacyPolicy/website` with structured fallback)
  - `/terms` — Terms & Conditions (`/v1/TermsAndConditions/website`)
  - `/refund-policy` — Cancellation & Refund Policy (`/v1/CancellationRefundPolicy/website`)
  - `/help` — Help & App Support (`/v1/Help/website`)
  - `/account-deletion` — Public Account & Data Deletion request instructions

## Environment Variables

Copy `.env.example` to `.env` for local overrides:

```env
VITE_API_BASE_URL=https://educenter2.runasp.net/api
VITE_GOOGLE_PLAY_URL=
VITE_APP_STORE_URL=
```

## Scripts

```bash
npm install
npm run dev      # Start local dev server (port 5174)
npm run lint     # Run ESLint with --max-warnings=0
npm run test     # Run Vitest unit tests
npm run build    # Type-check and build production bundle into dist/
```

## Deployment (MonsterASP / IIS)

1. `public/web.config` configures IIS URL Rewrite rules so SPA routes like `/privacy-policy` and `/account-deletion` resolve cleanly on direct navigation.
2. `.github/workflows/deploy.yml` runs lint, tests, build, and WebDeploy sync on pushes to `main`.
3. Add repository secrets in GitHub (`Settings > Secrets and variables > Actions`):
   - `WEBDEPLOY_USERNAME`
   - `WEBDEPLOY_PASSWORD`
