# Validation — 3 November 2026
- TypeScript compilation and Vite production build passed.
- 3 domain tests passed: zero-budget guidance for all occasions, budget/occasion filtering, complete content and HTTPS outbound links.
- Chrome viewport review at desktop and 390 x 844 mobile.
- Created a visit, checked a task, saved and reloaded: the stored visit and 1/5 progress were retained.
- Loaded and recolored a locally bundled GLB, with render batching from 141 meshes to material groups.
- Exported an Arabic personalized card as a 1080 x 1350 PNG and visually reviewed it.
- Production build opened offline after service worker installation: main heading and 3D canvas present. The fix ignores response Vary headers when matching app-owned cached assets.
- Android debug APK built successfully, package com.rafiq.visit, version 2.0.0 / 20000. Runtime native share, hardware back and install could not be tested because no phone was attached on this date.
- New private GitHub repository created. Fonts excluded from source redistribution and embedded in compiled CSS on the prepared build machine.
- First Vercel static deployment became production automatically (Vercel first-project behavior). Public-final publication was explicitly approved by the user.

Limitations: catalog inspiration, approximate budgets, external store discovery only; no purchase or merchant stock API. Data stays in browser/app local storage and is not synchronized. Browser cache deletion removes plans. Store publishing needs independent release signing and Play Console review. No claim of universal device compatibility or store approval.


## 2.1.0 — 3 November 2026
Expanded catalog: 69 unique source-linked flower records; exact arrangement, budget and source validation included in six passing domain tests. Mobile viewport 390x844: vase filter returned 20 matching products, no horizontal overflow and no image failure placeholders in the loaded catalog. Merchant photos are network resources and are not guaranteed offline. Production TypeScript/Vite build passed. 3D previews use sourced rose/vase assets and smooth procedural tulip/daisy geometry. Android debug build is a competition artifact, not a signed store release; no physical handset verification was performed for this update.

## 2.2.0 — 3 November 2026
Nine content/domain tests passed. Production TypeScript/Vite build passed. Browser at 390x844: seven flower choices present; studio and card dialog showed no horizontal overflow. Newborn WhatsApp message personalization transferred intact into card editor. Newborn card exported successfully as 1080x1350 PNG and visually reviewed. Adding a newborn idea inserted its title and guidance into plan notes. Procedural petals are merged per flower head to reduce draw calls. Compact stems begin inside the wrapper opening instead of extending through its sides. Android runtime has not been checked on a physical phone for this update.

## 2.3.0 — card customization
Eleven domain/content tests passed, including bilingual occasion draft coverage and all three export dimensions. Production build passed and compiled version 2.3 was confirmed. Browser at 390x844: English graduation draft with recipient/sender, classic font and geometric corners exported as 1080x720; editor had no horizontal overflow. Arabic newborn draft with modern font, size 60 and double-line border exported as 1080x1080. Both exported images were visually reviewed. Native Android debug build passed; physical device checks remain pending.

## 3.0.0 — 3 November 2026
19 tests passed across content and server behavior: 90 unique local phrase records with complete occasion/stage coverage, 18 situation/avoid/reason entries, city search encoding, server key isolation, input bounds, origin rejection, provider error states and mocked Gemini output extraction. Production TypeScript/Vite build and Android debug assemble passed (versionCode 30000 / 3.0.0).
Mobile browser at 390x844: newborn exit phrases, family-declines-visit reply, map search switched from Jeddah to Riyadh correctly, composer added two types and removed a selected stem (5 to 4), no horizontal overflow in tested flows. Generated flower composition visually reviewed.
Live production UI integration: GEMINI_API_KEY confirmed present as Hidden Secret without reading its value. A synthetic patient-visit question returned a real Google Gemini response with suggested wording, explanation, avoid guidance and short alternative; no API errors. No real personal/medical details were used. Android APK is built for local demonstrations and has not been runtime-tested on a physical phone for this release. The library is editorial Saudi-style text; external ArabicDialectHub data was not imported because its source repository was unavailable. City discovery is map search/merchant links, not live stock or distance listings.
