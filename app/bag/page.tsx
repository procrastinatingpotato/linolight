import type { Metadata } from "next";
import { BagView } from "@/components/BagView";

export const metadata: Metadata = { title: "Your bag" };

export default function BagPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Your bag</p>
          <h1>Ready to pull your order?</h1>
        </div>
      </div>
      <div className="wrap section" style={{ paddingTop: "clamp(32px, 5vw, 56px)" }}>
        <BagView />
      </div>
    </>
  );
}
