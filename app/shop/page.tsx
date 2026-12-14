import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopGrid } from "@/components/ShopGrid";
import { CutLine } from "@/components/Bits";

export const metadata: Metadata = {
  title: "Shop",
  description: "Linocut art prints, card sets, notebooks, tote bags, cushion covers, tea towels and gift wrap.",
};

export default function ShopPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">The shop</p>
          <h1>Everything we&apos;ve carved</h1>
          <p className="lede">Prints in numbered editions, and paper goods, textiles and candles in small batches. When a run sells out, it&apos;s gone.</p>
          <CutLine />
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: "clamp(64px, 10vw, 120px)" }}>
        <Suspense fallback={<p className="results">Loading the shop…</p>}>
          <ShopGrid />
        </Suspense>
      </div>
    </>
  );
}
