# Lino & Light

Website for Lino & Light, a hand-carved linocut studio in India. One carving, on paper, cloth and candlelight: art prints, cards, textiles and hand-poured soy candles wrapped in linocut labels.

Built with Next.js (App Router), React and TypeScript. No database and no payment provider yet. Every page is generated as static HTML.

## What makes it different: carve to reveal

- **Home hero.** The page opens as a solid black lino block. Moving the cursor carves it away with a gouge, and lino chips fly off. On phones, scrolling or tapping does the carving. Once about a quarter of the block is cut, it peels off. Visitors can also press "Skip carving".
- **Section and product reveals.** Sections are revealed by a zig-zag gouge cut as they scroll into view.
- **Mirrored block view.** On product pages, "Show the carved block" flips the art to show the block as it was carved, back to front.
- **"What brings you here?"** The hero asks whether the visitor is shopping, carving lino or making candles. The answer is remembered in the browser and changes which sections the home page and the Make page show first. A bar under the header lets visitors switch or go back to everything. Nothing is ever hidden.
- **Accessibility fallbacks.** Visitors who have reduced motion turned on, or who browse without JavaScript, see the page directly with no block. Tabbing into the hero also clears it.

## Look

Minimal and monochrome: one near-black ink (`#141414`) on warm paper (`#F4F2ED`), with three greys. Headings use Instrument Serif and body text uses Inter, both from Google Fonts. The colour tokens are at the top of `app/globals.css`, and the "Minimal monochrome" block at the end of that file holds the square-edged, hairline styling.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, collections, featured pieces, four steps, gifting banner |
| `/shop` | Every finished piece (prints, textiles, candles), with filters for collection and type and a sort order (kept in the URL) |
| `/shop/[slug]` | Product page with colour, quantity and "Add to bag" (supplies too) |
| `/make` | Linocut and candle-making supplies and starter kits |
| `/how-its-made` | The process, the block compared with the print, and care notes |
| `/gifting` | Bulk and corporate orders, with an enquiry form |
| `/contact` | Contact form, plus shipping and returns questions |
| `/bag` | The full bag |

## The bag (demo checkout)

- The bag works: add, change quantity and remove. It is saved in the visitor's browser (localStorage).
- **There is no online payment yet.** "Order on WhatsApp" opens a WhatsApp chat with the order already typed in.
- When you are ready for card and UPI payments, connect a gateway (for example Razorpay or Cashfree) in `components/BagView.tsx`.

## Run it locally

Needs Node.js 20 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

To test the production build:

```bash
npm run build
```

```bash
npm start
```

## Before going live

1. **Business details.** Fill in `lib/site.ts`: email address, Instagram handle and WhatsApp number. Each one is marked `TODO`. The forms send to that email address and WhatsApp number.
2. **Products and stock.** Prices, candle scents, burn times, supply contents and sizes, edition sizes and the "left" counts in `lib/products.ts` are sample data. Update them to match real stock.
3. **Shipping and returns.** The policy text on `/contact` (including the note on candles melting in transit) and the shipping charges in `lib/site.ts` (free above ₹999, otherwise ₹99) are drafts. Confirm them first.
4. **Candle labels.** Packed candles need a label with your name and address, net quantity, month and year of packing, and MRP (Legal Metrology rules). Add a burn-safety warning too.
5. **Photos.** The product images are drawn in code (`components/ProductArt.tsx` and `components/Motif.tsx`). Swap in real photos once you have them.

## Deploy (Cloudflare)

The site is built as plain HTML files (`npm run build:static`, output in `out/`). It is served by Cloudflare Workers using `wrangler.jsonc`.

To connect it the first time, in the Cloudflare dashboard:

1. Go to **Workers & Pages → Create → Import a repository**, and pick `linolight` on GitHub.
2. Set the **Build command** to `npm run build:static`.
3. Leave the **Deploy command** as `npx wrangler deploy`.
4. Click **Deploy**.

The site goes live at `https://linolight.<your-subdomain>.workers.dev`, and every push to `main` redeploys it. You can add your own domain later under the Worker's **Settings → Domains & Routes**.

To check the Cloudflare version on your own computer:

```bash
npm run build:static
```

```bash
npx wrangler dev
```

## Where things live

- `app/`: pages and global styles (`app/globals.css`)
- `components/CarveCover.tsx`: the hero carving (canvas)
- `components/CarveReveal.tsx`: the zig-zag reveal on scroll
- `components/Path.tsx`: the shopping / linocut / candle-making choice
- `components/Cart.tsx`: bag state
- `lib/products.ts`: the catalogue
- `lib/site.ts`: business details and shipping rules
