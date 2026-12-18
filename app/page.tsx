import Link from "next/link";
import { ProductList } from "@/components/ProductCard";
import { PathChooser, PathOrder } from "@/components/Path";
import { featured, suppliesFor, type Product } from "@/lib/products";

function Short({ id, title, items, more }: { id: string; title: string; items: Product[]; more: { href: string; label: string } }) {
  return (
    <section className="section" aria-labelledby={id}>
      <div className="wrap">
        <div className="section__head">
          <h2 id={id}>{title}</h2>
          <Link href={more.href} className="textlink">
            {more.label}
          </Link>
        </div>
        <ProductList items={items} />
      </div>
    </section>
  );
}

const sections = {
  featured: <Short id="feat-title" title="New pieces" items={featured} more={{ href: "/shop", label: "Shop all" }} />,
  lino: (
    <Short id="lino-title" title="For linocut" items={suppliesFor("lino")} more={{ href: "/make#lino", label: "All linocut supplies" }} />
  ),
  pour: (
    <Short
      id="pour-title"
      title="For candle making"
      items={suppliesFor("candle")}
      more={{ href: "/make#candles", label: "All candle-making supplies" }}
    />
  ),
};

const order = {
  default: ["featured"],
  shop: ["featured"],
  lino: ["lino"],
  candle: ["pour"],
};

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="eyebrow">Hand-carved in India</p>
          <h1 id="hero-title">
            One carving. On <em>paper</em>, <em>cloth</em> and <em>candlelight</em>.
          </h1>
          <p className="lede">
            Linocut prints, textiles and hand-poured candles. And the tools to make your own.
          </p>
          <PathChooser scrollTo="for-you" />
        </div>
      </section>

      <div id="for-you" className="flow">
        <PathOrder sections={sections} order={order} />
      </div>
    </>
  );
}
