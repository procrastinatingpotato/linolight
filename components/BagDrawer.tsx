"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "./Cart";
import { ProductArt } from "./ProductArt";
import { QtyStepper } from "./QtyStepper";
import { rupees } from "@/lib/products";
import { site } from "@/lib/site";

export function BagDrawer() {
  const { open, setOpen, lines, subtotal, shipping, total, setQty, remove } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const toFree = site.freeShippingAbove - subtotal;

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-label="Your bag"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === ref.current) setOpen(false);
      }}
    >
      <div className="drawer__panel">
        <div className="drawer__head">
          <h2>Your bag</h2>
          <button type="button" className="icon-btn" aria-label="Close bag" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p>Nothing carved out for you yet.</p>
            <Link href="/shop" className="btn btn--ink" onClick={() => setOpen(false)}>
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <p className="drawer__ship">
              {toFree > 0 ? (
                <>
                  Add <strong>{rupees(toFree + 1)}</strong> more for free shipping.
                </>
              ) : (
                <>Your order ships free.</>
              )}
            </p>
            <ul className="drawer__lines">
              {lines.map((l) => (
                <li key={l.key} className="line">
                  <Link href={`/shop/${l.slug}`} className="line__art" onClick={() => setOpen(false)}>
                    <ProductArt type={l.product.type} motif={l.product.motif} variant={l.variant} />
                  </Link>
                  <div className="line__info">
                    <Link href={`/shop/${l.slug}`} className="line__name" onClick={() => setOpen(false)}>
                      {l.product.name}
                    </Link>
                    {l.variantName && <span className="line__meta">{l.variantName}</span>}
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
            <Link href="/bag" className="btn btn--ink btn--wide" onClick={() => setOpen(false)}>
              Review bag and check out
            </Link>
          </>
        )}
      </div>
    </dialog>
  );
}
