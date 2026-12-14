import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuy } from "@/components/AddToBag";
import { ProductCard } from "@/components/ProductCard";
import { collections, craftNames, getProduct, products, typeLabel } from "@/lib/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = collections.find((c) => c.slug === product.collection);
  const craft = product.craft ? craftNames[product.craft] : undefined;
  // Where this product lives: a collection in the shop, or a craft on the Make page.
  const home = craft
    ? { root: { href: "/make", label: "Make" }, href: `/make#${product.craft === "lino" ? "lino" : "candles"}`, name: craft.name, story: craft.story }
    : { root: { href: "/shop", label: "Shop" }, href: `/shop?collection=${collection!.slug}`, name: collection!.name, story: collection!.story };
  const more = products
    .filter((p) => (craft ? p.craft === product.craft : p.collection === product.collection) && p.slug !== product.slug)
    .slice(0, 4);

  return (
    <>
      <div className="wrap" style={{ paddingTop: "clamp(28px, 4vw, 48px)" }}>
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href={home.root.href}>{home.root.label}</Link>
            </li>
            <li>
              <Link href={home.href}>{home.name}</Link>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <p className="eyebrow" style={{ marginTop: 24 }}>
          {typeLabel[product.type]} · {home.name}
        </p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", margin: "8px 0 32px", letterSpacing: "-0.035em" }}>{product.name}</h1>

        <ProductBuy product={product} />

        <div className="pdp-info">
          <div className="prose">
            <h2>{craft ? "About this" : "About this piece"}</h2>
            <p>{product.summary}</p>
            <p>{home.story}</p>
          </div>
          <div>
            <h2>Details</h2>
            <dl className="specs">
              {product.details.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <section className="section" aria-labelledby="more-title">
          <div className="wrap">
            <div className="section__head">
              <h2 id="more-title">{craft ? `More ${craft.name.toLowerCase()}` : `More from ${home.name}`}</h2>
            </div>
            <div className="grid">
              {more.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
