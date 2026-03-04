# Machinery Starter (Next.js)

A reusable, SEO-ready category + subcategory starter template for machinery sites.

## Run locally
```bash
npm install
npm run dev
```

## Structure
- Categories live in `src/data/categories.json`
- Category pages are generated at `/category/[...slug]`
- Navigation is generated from JSON via `src/components/MegaMenu.tsx`

## Add images
Put your hero images in `public/images/` and match the filenames used in `categories.json`.