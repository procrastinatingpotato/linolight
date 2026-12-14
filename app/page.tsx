import Link from "next/link";
import { CarveCover } from "@/components/CarveCover";
import { CarveReveal } from "@/components/CarveReveal";
import { Motif } from "@/components/Motif";
import { ProductCard } from "@/components/ProductCard";
import { CutLine, StepIcon, steps } from "@/components/Bits";
import { collections, featured, motifNames } from "@/lib/products";

const tickerWords = [
  "Carved by hand",
  "Numbered editions",
  "Printed on paper and cloth",
  "Hand-poured soy candles",
  "Small batches",
  "Shipped across India",
  "Two inks: indigo and madder",
];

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
                Every design starts as a block of lino carved by hand. We print it as a numbered art print, a card and a
                cotton tote, and wrap it around a hand-poured candle, so you can collect the whole story.
              </p>
              <div className="hero__ctas">
                <Link href="/shop" className="btn btn--ink">
                  Shop the first collections
                </Link>
                <Link href="/how-its-made" className="btn">
                  See how it&apos;s made
                </Link>
              </div>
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
          <div className="grid">
            {featured.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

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

      <section className="section" aria-labelledby="gift-title">
        <div className="wrap">
          <div className="banner">
            <div>
              <h2 id="gift-title">Gifts for Diwali, weddings and teams</h2>
              <p>Custom card sets, printed totes and gift boxes, made in small batches for companies and families.</p>
            </div>
            <Link href="/gifting" className="btn btn--paper">
              Ask about bulk orders
            </Link>
            <Motif id="marigold" className="banner__motif" inks={{ ink: "#fff", accent: "#fff", paper: "#C8502A" }} />
          </div>
        </div>
      </section>
    </>
  );
}
