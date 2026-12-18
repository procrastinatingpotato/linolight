"use client";

import { useState } from "react";
import { useCart } from "./Cart";
import { QtyStepper } from "./QtyStepper";
import { rupees, stockLine, type Product } from "@/lib/products";
import { site } from "@/lib/site";

/** Price, options and the add-to-bag action. */
export function ProductBuy({ product }: { product: Product }) {
  const { add } = useCart();
  const [variant, setVariant] = useState(product.variants?.[0]?.id);
  const [qty, setQty] = useState(1);
  const soldOut = product.left === 0;

  return (
    <div className="pdp">
      <div className="pdp__buy">
        <div className="pdp__price">
          <span>{rupees(product.price)}</span>
          <span className="pdp__stock">
            {stockLine(product)}
          </span>
        </div>

        {product.variants && (
          <fieldset className="swatches">
            <legend>Colour</legend>
            <div>
              {product.variants.map((v) => (
                <label key={v.id} className="swatch">
                  <input type="radio" name="variant" value={v.id} checked={variant === v.id} onChange={() => setVariant(v.id)} />
                  <span className="swatch__dot" style={{ background: v.swatch }} />
                  {v.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="pdp__actions">
          <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} label={product.name} max={Math.min(10, product.left)} />
          <button type="button" className="btn btn--ink btn--grow" disabled={soldOut} onClick={() => add(product.slug, variant, qty)}>
            {soldOut ? "Sold out" : "Add to bag"}
          </button>
        </div>
        <p className="pdp__note">
          Ships in 2 to 3 days from the studio. Free shipping above {rupees(site.freeShippingAbove)}.
        </p>
      </div>
    </div>
  );
}
