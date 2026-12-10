# Licia Cakes website

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Exported as a static site and hosted on Netlify. Orders go to WhatsApp; there is no checkout yet.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to /out
```

## Deploy to Netlify

- **From Git (recommended):** push this repo to GitHub, then in Netlify choose Add new site > Import an existing project. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
- **Quick drop:** run `npm run build` and drag the `out` folder onto https://app.netlify.com/drop.

## Where things live

| What | File |
| --- | --- |
| Business name, WhatsApp number, address, hours, Instagram | `src/lib/site.ts` |
| Products, prices, sizes, photos, descriptions | `src/lib/products.ts` |
| Colours and fonts | `src/app/globals.css` (`@theme`) |
| Photos | `public/images/` |
| Hero order sentence (tappable words) | `src/components/HeroOrder.tsx` |
| Photo carousel | `src/components/PhotoCarousel.tsx` |
| Product page ordering (size, quantity, WhatsApp message) | `src/components/ProductOrder.tsx` |
| Custom order form | `src/components/CustomOrderForm.tsx` |

The WhatsApp number must be digits only in international format (e.g. `2348012345678`).

## Before launch

- Replace the dummy content in `src/lib/site.ts` and `src/lib/products.ts` (number, address, prices, names).
- Swap the stock photos in `public/images/` for her own. The current ones are free Pexels photos.

## Later

- **Sanity:** move `products.ts` into a Sanity dataset so she can edit products herself. Only the getters in `products.ts` need to change.
- **Paystack:** add Paystack Inline on the product page plus a Netlify Function to verify transactions. Static export can stay; the function runs separately.
