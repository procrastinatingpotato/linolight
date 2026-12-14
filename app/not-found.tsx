import Link from "next/link";
import { Motif } from "@/components/Motif";

export default function NotFound() {
  return (
    <div className="wrap section" style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
      <div style={{ flex: "0 1 220px" }}>
        <Motif id="umbrella" />
      </div>
      <div className="prose" style={{ flex: "1 1 360px" }}>
        <p className="eyebrow">Page not found</p>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", color: "var(--ink)" }}>This block was never carved</h1>
        <p>The page you&apos;re after doesn&apos;t exist, or it sold out and was retired.</p>
        <p>
          <Link href="/shop" className="btn btn--ink">
            Back to the shop
          </Link>
        </p>
      </div>
    </div>
  );
}
