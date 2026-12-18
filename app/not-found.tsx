import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <div className="prose">
        <p className="eyebrow">Page not found</p>
        <h1>This block was never carved</h1>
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
