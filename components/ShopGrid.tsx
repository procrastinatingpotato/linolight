"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { candleRange, collections, shopProducts, shopTypes, typeNames } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "scarce", label: "Fewest left" },
];

export function ShopGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const collection = params.get("collection") ?? "all";
  const type = params.get("type") ?? "all";
  const sort = params.get("sort") ?? "featured";

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "all" || (key === "sort" && value === "featured")) next.delete(key);
    else next.set(key, value);
    const q = next.toString();
    router.replace(q ? `/shop?${q}` : "/shop", { scroll: false });
  };

  let list = shopProducts.filter(
    (p) =>
      (collection === "all" || p.collection === collection) &&
      (type === "all" || p.type === type || (type === "candles" && candleRange.includes(p))),
  );
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "scarce") list = [...list].sort((a, b) => a.left - b.left);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter products">
        <div className="chips" role="radiogroup" aria-label="Collection">
          <button type="button" role="radio" aria-checked={collection === "all"} className="chip" onClick={() => set("collection", "all")}>
            Everything
          </button>
          {collections.map((c) => (
            <button key={c.slug} type="button" role="radio" aria-checked={collection === c.slug} className="chip" onClick={() => set("collection", c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="filters__selects">
          <label>
            <span>Product</span>
            <select value={type} onChange={(e) => set("type", e.target.value)}>
              <option value="all">All products</option>
              <option value="candles">All candles</option>
              {shopTypes.map((t) => (
                <option key={t} value={t}>
                  {typeNames[t]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Sort</span>
            <select value={sort} onChange={(e) => set("sort", e.target.value)}>
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="results" aria-live="polite">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>

      {list.length ? (
        <div className="grid" key={`${collection}-${type}-${sort}`}>
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>Nothing carved in that combination yet.</p>
          <button type="button" className="btn btn--line" onClick={() => router.replace("/shop", { scroll: false })}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
