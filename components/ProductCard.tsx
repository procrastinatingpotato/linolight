import Link from "next/link";
import { ProductArt } from "./ProductArt";
import { CarveReveal } from "./CarveReveal";
import { rupees, stockLine, typeLabel, type Product } from "@/lib/products";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const low = product.left <= 10;
  return (
    <Link href={`/shop/${product.slug}`} className="card">
      <CarveReveal className="card__art" delay={(index % 4) * 110} passes={6}>
        <ProductArt type={product.type} motif={product.motif} variant={product.variants?.[0]?.id} />
      </CarveReveal>
      <span className="card__type">{typeLabel[product.type]}</span>
      <span className="card__row">
        <span className="card__name">{product.name}</span>
        <span className="card__price">{rupees(product.price)}</span>
      </span>
      <span className={`card__stock${low ? " is-low" : ""}`}>
        {stockLine(product)}
      </span>
    </Link>
  );
}
