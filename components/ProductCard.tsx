import Link from "next/link";
import { rupees, stockLine, typeLabel, type Product } from "@/lib/products";

/** One product as a line of text: name, what it is, stock and price. */
export function ProductCard({ product }: { product: Product; index?: number }) {
  return (
    <li>
      <Link href={`/shop/${product.slug}`} className="item">
        <span className="item__name">{product.name}</span>
        <span className="item__meta">
          {typeLabel[product.type]} · {stockLine(product)}
        </span>
        <span className="item__price">{rupees(product.price)}</span>
      </Link>
    </li>
  );
}

/** A list of products, one per line. */
export function ProductList({ items }: { items: Product[] }) {
  return (
    <ul className="list">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </ul>
  );
}
