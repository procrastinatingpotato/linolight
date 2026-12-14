"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./Cart";
import { ProductArt } from "./ProductArt";
import { QtyStepper } from "./QtyStepper";
import { rupees } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

export function BagView() {
  const { lines, subtotal, shipping, total, setQty, remove, clear } = useCart();
  const [tried, setTried] = useState(false);

  if (lines.length === 0) {
    return (
      <div className="empty">
        <p className="lede">Your bag is empty. Nothing carved out for you yet.</p>
        <Link href="/shop" className="btn btn--ink">
          Browse the shop
        </Link>
      </div>
    );
  }

  const orderText = [
    `Hello ${site.name}, I'd like to order:`,
    ...lines.map((l) => `• ${l.qty} × ${l.product.name}${l.variantName ? ` (${l.variantName})` : ""} - ${rupees(l.qty * l.product.price)}`),
    `Shipping: ${shipping ? rupees(shipping) : "Free"}`,
    `Total: ${rupees(total)}`,
  ].join("\n");

  return (
    <div className="bag">
      <div className="bag__main">
        <ul className="bag__lines">
          {lines.map((l) => (
            <li key={l.key} className="line">
              <Link href={`/shop/${l.slug}`} className="line__art">
                <ProductArt type={l.product.type} motif={l.product.motif} variant={l.variant} />
              </Link>
              <div className="line__info">
                <Link href={`/shop/${l.slug}`} className="line__name">
                  {l.product.name}
                </Link>
                <span className="line__meta">
                  {l.variantName ? `${l.variantName} · ` : ""}
                  {rupees(l.product.price)} each
                </span>
                <div className="line__row">
                  <QtyStepper value={l.qty} onChange={(q) => setQty(l.key, q)} label={l.product.name} small />
                  <button type="button" className="link-btn" onClick={() => remove(l.key)}>
                    Remove
                  </button>
                </div>
              </div>
              <span className="line__price">{rupees(l.qty * l.product.price)}</span>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", marginTop: 20 }}>
          <Link href="/shop" className="link-btn">
            Keep shopping
          </Link>
          <button type="button" className="link-btn" onClick={clear}>
            Empty bag
          </button>
        </div>
      </div>

      <aside className="bag__side" aria-labelledby="summary-title">
        <h2 id="summary-title">Order summary</h2>
        <dl className="totals">
          <div>
            <dt>Subtotal</dt>
            <dd>{rupees(subtotal)}</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd>{shipping ? rupees(shipping) : "Free"}</dd>
          </div>
          <div className="totals__grand">
            <dt>Total</dt>
            <dd>{rupees(total)}</dd>
          </div>
        </dl>
        <button type="button" className="btn btn--ink btn--wide" onClick={() => setTried(true)}>
          Check out
        </button>
        {tried && (
          <p className="notice" role="status">
            Online payment is coming soon. For now, send your order on WhatsApp and we&apos;ll confirm it with a UPI
            payment link.
          </p>
        )}
        <a className="btn btn--wide" href={whatsappLink(orderText)} target="_blank" rel="noopener noreferrer">
          Order on WhatsApp
        </a>
      </aside>
    </div>
  );
}
