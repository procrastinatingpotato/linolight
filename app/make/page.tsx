import type { Metadata } from "next";
import Link from "next/link";
import { CutLine } from "@/components/Bits";
import { ProductCard } from "@/components/ProductCard";
import { PathOrder } from "@/components/Path";
import { craftNames, suppliesFor, type Craft } from "@/lib/products";

export const metadata: Metadata = {
  title: "Make your own",
  description: "Linocut tools, lino blocks, inks and candle-making supplies, plus starter kits for your first print or pour.",
};

const tips: Record<Craft, { title: string; items: string[] }> = {
  lino: {
    title: "New to linocut?",
    items: [
      "Start with the starter kit. It has everything for your first prints, including two designs to trace.",
      "Carve away from your hand, and keep the hand holding the block behind the blade.",
      "Whatever you carve away stays white. Whatever you leave gets inked.",
      "Your print comes out mirrored, so reverse any lettering when you trace it.",
    ],
  },
  candle: {
    title: "New to candle making?",
    items: [
      "Start with the starter kit. It makes four candles and includes a guide to your first pour.",
      "Melt soy wax in a water bath, never over a direct flame, and never leave melting wax alone.",
      "Fix the wick to the centre of the jar before you pour, and let candles cure for a week or two before burning.",
      "Fragrance oils are coming soon. We're checking the courier rules for shipping them safely.",
    ],
  },
};

function CraftSection({ craft }: { craft: Craft }) {
  const items = suppliesFor(craft);
  const t = tips[craft];
  const id = craft === "lino" ? "lino" : "candles";
  return (
    <section className={`section${craft === "candle" ? " section--glow" : ""} make-section`} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section__head">
          <div>
            <p className="eyebrow">{craft === "lino" ? "Carve" : "Pour"}</p>
            <h2 id={`${id}-title`}>{craftNames[craft].name}</h2>
            <CutLine />
          </div>
          <p>{craftNames[craft].story}</p>
        </div>
        <div className="grid">
          {items.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
        <aside className="tips" aria-labelledby={`${id}-tips`}>
          <h3 id={`${id}-tips`}>{t.title}</h3>
          <ul>
            {t.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default function MakePage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Make your own</p>
          <h1>Tools for carving and pouring</h1>
          <p className="lede">
            The same supplies we use in the studio, for linocut and for candle making. Not sure where to start? Each craft
            has a starter kit with everything for your first go.
          </p>
          <p className="make-jump">
            <Link href="#lino" className="btn">
              Linocut supplies
            </Link>
            <Link href="#candles" className="btn">
              Candle-making supplies
            </Link>
          </p>
          <CutLine />
        </div>
      </div>
      <PathOrder
        sections={{ lino: <CraftSection craft="lino" />, candle: <CraftSection craft="candle" /> }}
        order={{ default: ["lino", "candle"], shop: ["lino", "candle"], lino: ["lino", "candle"], candle: ["candle", "lino"] }}
      />
    </>
  );
}
