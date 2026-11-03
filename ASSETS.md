# Asset sources
3D: Innerscene, Rose bouquet in glass vase, CC0; https://www.innerscene.com/tools/library/3d-parts/rose-bouquet-in-glass-vase-cdc208fd
Font: Thmanyah Sans from existing user workspace font files; https://font.thmanyah.com
Photos: https://images.unsplash.com/photo-1563241527-3004b7be0ffd (bouquet), photo-1525310072745-f49212b5ac6d (yellow), photo-1490750967868-88aa4486c946 (white), photo-1507842217343-583bb7270b66 (book), photo-1606313564200-e75d5e30476c (dates/chocolate), photo-1519689680058-324335c77eba (baby), photo-1547592180-85f173990554 (meal), photo-1455390582262-044cdead277a (card).
External shop discovery destinations: https://floward.com/en-sa and https://flowerpalace.sa/en/gifts . Products and budgets are not claimed as these shops' stock or prices.

## Catalog expansion — 3 November 2026
69 merchant arrangement records in src/catalog.json: 36 from Flower Palace's public published catalog with image_is_illustrative=false, and 33 from FNP's public product cards / basket product page. Retail prices are observed snapshots, not a live feed. Source product URLs and checkedAt accompany each record. Flower/occasion tags inferred from product titles are editorial; they do not claim unverified ingredients or store guarantees. Merchant images remain at their source URLs and require network access; failures show a neutral unavailable state, not a substitute product photo.
Flower Palace public catalog: https://flowerpalace.sa/en/flowers
FNP public storefront: https://www.fnp.sa/en
Basket: https://www.fnp.sa/en/gift/perfect-edible-and-flowers-gift-hamper

Additional original CC0 GLB models from Innerscene:
- https://www.innerscene.com/tools/library/3d-parts/low-poly-nature-tulip-flower-11f4e501
- https://www.innerscene.com/tools/library/3d-parts/low-poly-nature-daisy-flower-39f38f96
- https://www.innerscene.com/tools/library/3d-parts/stem-cylinder-vase-c9150b58
New wrappers, box and basket previews are geometric arrangement containers made in code; they are not scans of merchant products. Tulip and daisy low-poly assets were evaluated as references; the final smooth tulip and daisy previews use procedural geometry. Merchant photos remain the reference for actual product appearance.

## 2.2.0 preview design
The seven flower previews are now entirely procedural geometry. Compact head placement, shorter stems, collar foliage and opaque raised containers replace imported long-stem arrangements. These are illustrative previews, not scanned merchant products. Original Innerscene assets are retained for attribution/history but are not used by the current scene.
Eight greeting card themes are drawn locally using Canvas. The preview is generated from the same rendering function as the downloaded PNG. All phrase copy and occasion planning suggestions are editorial content written for this app.
Inspiration for newborn gift categories: https://www.fnp.sa/en/gifts/new-born . The app links to that independent category and does not claim stock, delivery or partnership.

## 2.3.0 card editor
Card decorations are now independently drawn line borders, geometric corners, botanical elements, flowers or stars; users can also choose no decoration. Three system/local font stacks and adjustable font size/line spacing are rendered locally. Portrait, square and landscape are digital image aspect ratios, not physical print dimensions. Arabic and English writing guides and phrase blocks are original editorial copy; language selection changes draft suggestions and card labels/direction, and inserting a generated draft requires the user's explicit editor action.

## Version 3 sources and generated asset
- Ministry of Health visitor responsibilities (patient visit rules only): https://www.moh.gov.sa/HealthAwareness/EducationalContent/HealthTips/Documents/2019-05-15-001.pdf . Guidance paraphrased; hospital-specific instructions take precedence.
- src/visitGuideData.ts: 90 original editorial Saudi-style phrase records with IDs, occasion, stage, tone and source; 18 original situational replies with avoid examples and reasons. These are not presented as an externally validated Saudi etiquette corpus. Regional/family customs vary.
- ArabicDialectHub paper was investigated, but its stated GitHub source returned 404; no phrase data or license was copied from that unavailable repository.
- FNP Jeddah category verified: https://www.fnp.sa/en/gifts-jeddah . City links open map searches; no live distance/stock/coverage claims.
- public/images/flower-atlas-v3.png: generated with built-in image_gen, transparent photorealistic-style atlas, seven columns: pink rose, pink spray rose, white Casablanca lily, lavender chrysanthemum, white gypsophila, peach tulip, cream daisy. Prompt: one transparent florist sprite atlas with seven separate equal-width columns, natural petal detail, short green stems, front three-quarter studio lighting, no vase, text or cartoon. Original generated file: exec-e7b32b93-d436-4da4-b1d9-0869afdad4be.png. Copied without pixel editing; CSS selects columns. Vessels are CSS previews. These generated assets are illustrative, not merchant product photographs.
- Google Gemini generateContent implementation: https://ai.google.dev/api/generate-content and https://aistudio.google.com/docs/models/gemini-3.1-flash-lite . Key server-only via x-goog-api-key header, no visitor message database. Provider data processing follows Google service policy; the app does not claim zero provider retention.
