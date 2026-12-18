# Lino & Light

Website for Lino & Light, a hand-carved linocut studio in India. One carving, on paper, cloth and candlelight: art prints, cards, textiles and hand-poured soy candles wrapped in linocut labels.

Built with Next.js (App Router), React and TypeScript. No database and no payment provider yet. Every page is generated as static HTML.

## How it works

- **Text first.** There are no pictures for now. Products are shown as plain lists with the name, the type, how many are left and the price. Photos of the real prints and candles will go in once they're ready.
- **"What brings you here?"** The home page asks whether the visitor is shopping, carving lino or making candles, as three plain links. The answer is remembered in the browser and changes which list the home page shows and which section the Make page shows first. A bar under the header lets visitors switch or go back to everything. Nothing is ever hidden.

## Look

Very minimal and monochrome: one near-black ink (`#141414`) on warm paper (`#F4F2ED`), with a grey for secondary text and a light grey for hairline rules. No dark sections, no boxes and no images. Headings use Instrument Serif and body text uses Inter, both from Google Fonts. All the styles are in `app/globals.css`, with the colour tokens at the top.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, the three-way choice, and a short list that follows the choice |
| `/shop` | Every finished piece (prints, textiles, candles), with filters for collection and type and a sort order (kept in the URL) |
| `/shop/[slug]` | Product page with colour, quantity and "Add to bag" (supplies too) |
| `/make` | Linocut and candle-making supplies and starter kits |
| `/how-its-made` | The process in four steps, editions, and care notes |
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
5. **Photos.** The site has no images yet. Each product keeps a `motif` field in `lib/products.ts` (chai, rickshaw, marigold, lotus, umbrella, peacock), so photos can be matched to products when they arrive.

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
- `components/ProductCard.tsx`: a product as one row of a list
- `components/Path.tsx`: the shopping / linocut / candle-making choice
- `components/Cart.tsx`: bag state
- `lib/products.ts`: the catalogue
- `lib/site.ts`: business details and shipping rules
