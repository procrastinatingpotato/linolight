import Link from "next/link";
import { CarveCover } from "@/components/CarveCover";
import { CarveReveal } from "@/components/CarveReveal";
import { Motif } from "@/components/Motif";
import { ProductCard } from "@/components/ProductCard";
import { CutLine, StepIcon, steps } from "@/components/Bits";
import { PathChooser, PathOrder } from "@/components/Path";
import { candleRange, collections, featured, getProduct, motifNames, suppliesFor, type Product } from "@/lib/products";

const tickerWords = [
  "Carved by hand",
  "Numbered editions",
  "Printed on paper and cloth",
  "Hand-poured soy candles",
  "Kits to make your own",
  "Shipped across India",
  "Two inks: indigo and madder",
];

const pick = (...slugs: string[]) => slugs.map(getProduct).filter((p): p is Product => Boolean(p));

function Grid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map((p, i) => (
        <ProductCard key={p.slug} product={p} index={i} />
      ))}
    </div>
  );
}

const sections = {
  collections: (
    <section className="section" aria-labelledby="coll-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Three collections, six blocks</p>
            <h2 id="coll-title">Everyday India, cut in bold lines</h2>
            <CutLine />
          </div>
          <p>Each collection has two designs. Each design is carved once, printed on paper, card and cloth, and wrapped around a candle.</p>
        </div>
        <div className="collections">
          {collections.map((c, i) => (
            <Link key={c.slug} href={`/shop?collection=${c.slug}`} className="coll">
              <CarveReveal className="coll__art" delay={i * 180} passes={8}>
                {c.motifs.map((m) => (
                  <Motif key={m} id={m} label={motifNames[m]} />
                ))}
              </CarveReveal>
              <h3>{c.name}</h3>
              <p>{c.line}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  ),

  featured: (
    <section className="section section--stone" aria-labelledby="feat-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Start your collection</p>
            <h2 id="feat-title">Fresh off the block</h2>
            <CutLine />
          </div>
          <Link href="/shop" className="btn">
            See all pieces
          </Link>
        </div>
        <Grid items={featured} />
      </div>
    </section>
  ),

  candles: (
    <section className="section section--glow" aria-labelledby="candle-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Lino &amp; Light candles</p>
            <h2 id="candle-title">Poured by hand, wrapped in a print</h2>
            <CutLine />
          </div>
          <p>
            Soy wax in reusable jars, with labels printed from the same blocks as the art prints. {candleRange.length}{" "}
            candles, tealights and gift boxes.
          </p>
        </div>
        <Grid items={pick("chai-candle", "marigold-mini-candle", "lotus-tealights", "marigold-gift-box")} />
        <p className="section__more">
          <Link href="/shop?type=candles" className="btn">
            See all candles
          </Link>
        </p>
      </div>
    </section>
  ),

  steps: (
    <section className="section section--ink" aria-labelledby="how-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow" style={{ color: "#F6B79F" }}>
              From block to print
            </p>
            <h2 id="how-title">Four steps, no shortcuts</h2>
            <CutLine />
          </div>
          <p>Each block takes one to three days to carve. Every print is pulled by hand, so no two are exactly alike.</p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.id} className="step">
              <StepIcon id={s.id} />
              <span className="step__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  ),

  make: (
    <section className="section" aria-labelledby="make-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">Make your own</p>
            <h2 id="make-title">Carve a block or pour a candle at home</h2>
            <CutLine />
          </div>
          <Link href="/make" className="btn">
            See all supplies
          </Link>
        </div>
        <Grid items={pick("linocut-starter-kit", "gouge-set", "candle-making-starter-kit", "soy-wax-flakes")} />
      </div>
    </section>
  ),

  lino: (
    <section className="section section--stone" aria-labelledby="lino-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">For linocut makers</p>
            <h2 id="lino-title">Carve your own</h2>
            <CutLine />
          </div>
          <p>The tools we carve with in the studio, and a starter kit with two of our designs ready to trace.</p>
        </div>
        <Grid items={suppliesFor("lino")} />
        <p className="section__more">
          <Link href="/make#lino" className="btn">
            All linocut supplies
          </Link>
        </p>
      </div>
    </section>
  ),

  pour: (
    <section className="section section--stone" aria-labelledby="pour-title">
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">For candle makers</p>
            <h2 id="pour-title">Pour your own</h2>
            <CutLine />
          </div>
          <p>The soy wax, wicks and jars we pour with, in kitchen-table amounts. Fragrance oils are coming soon.</p>
        </div>
        <Grid items={suppliesFor("candle")} />
        <p className="section__more">
          <Link href="/make#candles" className="btn">
            All candle-making supplies
          </Link>
        </p>
      </div>
    </section>
  ),

  gift: (
    <section className="section" aria-labelledby="gift-title">
      <div className="wrap">
        <div className="banner">
          <div>
            <h2 id="gift-title">Gifts for Diwali, weddings and teams</h2>
            <p>Candles, card sets, printed totes and gift boxes, made in small batches for companies and families.</p>
          </div>
          <Link href="/gifting" className="btn btn--paper">
            Ask about bulk orders
          </Link>
          <Motif id="marigold" className="banner__motif" inks={{ ink: "#fff", accent: "#fff", paper: "#C8502A" }} />
        </div>
      </div>
    </section>
  ),
};

const order = {
  default: ["collections", "featured", "candles", "steps", "make", "gift"],
  shop: ["featured", "collections", "candles", "gift", "steps", "make"],
  lino: ["lino", "steps", "collections", "featured", "candles", "gift"],
  candle: ["pour", "candles", "collections", "featured", "steps", "gift"],
};

export default function Home() {
  return (
    <>
      <CarveCover>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">Hand-carved in India</p>
              <h1 id="hero-title">
                One carving. On <em>paper</em>, <em>cloth</em> and <em>candlelight</em>.
              </h1>
              <p className="lede">
                Every design starts as a block of lino carved by hand. We print it on paper and cloth and wrap it around
                hand-poured candles. And if you&apos;d like to make your own, we sell the tools and kits too.
              </p>
              <PathChooser scrollTo="for-you" />
            </div>
            <div className="hero__print">
              <figure className="sheet">
                <Motif id="marigold" label="Marigold linocut print" />
                <figcaption>
                  <span>7/30</span>
                  <span>Marigold, linocut on handmade paper</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </CarveCover>

      <div className="ticker" aria-label="What makes each piece">
        <div className="ticker__track">
          {[...tickerWords, ...tickerWords].map((w, i) => (
            <span key={i} aria-hidden={i >= tickerWords.length ? true : undefined}>
              {w}
            </span>
          ))}
        </div>
      </div>

      <div id="for-you" className="flow">
        <PathOrder sections={sections} order={order} />
      </div>
    </>
  );
}
