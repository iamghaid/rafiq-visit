# رفيق الزيارة — Rafiq Visit
Arabic mobile app companion for gifting and visits. No sign-in, backend or visitor database.

## Stack and development
TypeScript, React, Vite, Three.js / React Three Fiber, Capacitor Android, PWA.
Run npm ci, npm run dev, npm test, npm run build.

## Features
Six occasions; Saudi Arabic phrases; budget-aware gift suggestions; locally bundled interactive 3D bouquet with five color palettes; card editor and PNG export; favorites; local visit checklists and notes; offline caching; app install instructions.

## Data and commerce
Curated inspiration with approximate planning budgets, not shop prices. External links lead to independent stores or Maps searches. No checkout, stock claims or commercial partnerships. No visitor data is sent to a server. LocalStorage stores optional plans and favorites; the user can erase them in About. No analytics.

## Model and assets
Rose bouquet in glass vase, Innerscene original model, CC0:
https://www.innerscene.com/tools/library/3d-parts/rose-bouquet-in-glass-vase-cdc208fd
Bundled GLB, with runtime material coloring. Photos from Unsplash. Locally bundled Thmanyah Sans from existing user workspace font files; rights remain with Thmanyah. See ASSETS.md.

## Android and store release
Run npm run build, npx cap add android, npx cap sync android, then build with Android Studio / Gradle using the required JDK. The native bundle includes local assets, not just a hosted URL. Play Store release needs owner-controlled release signing, Play Console account, listing, privacy policy and data safety declarations, plus device testing. No store approval is claimed.

Font build note: source font files are excluded from Git. Obtain the licensed Thmanyah fonts from the official publisher and place Regular, Medium, Bold WOFF2 as public/fonts/regular.woff2, medium.woff2, bold.woff2. The Vite plugin embeds them into compiled CSS and removes standalone font files from dist. Without them the app uses the system sans fallback. Font files are not offered for standalone download.

Deployment policy: Git auto-deploy is disabled to keep the prepared, licensed-font competition build aligned with the APK. Build locally, sync Android, then deploy the static dist output manually. Do not distribute raw font files. Public APK download lives under dist/downloads and is excluded from offline precaching and the Android web-asset bundle.
