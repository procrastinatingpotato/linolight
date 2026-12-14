import Link from "next/link";
import { site } from "@/lib/site";
import { collections } from "@/lib/products";
import { Logo } from "./Logo";
import { SignUp } from "./SignUp";

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap site-foot__grid">
        <div className="site-foot__brand">
          <Link href="/" className="brand brand--light" aria-label="Lino & Light, home">
            <Logo />
            <span className="brand__name">Lino &amp; Light</span>
          </Link>
          <p>One carving, on paper, cloth and candlelight. {site.tagline}.</p>
          <SignUp />
        </div>
        <nav aria-label="Collections">
          <h2>Collections</h2>
          <ul>
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?collection=${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Shop">
          <h2>Shop</h2>
          <ul>
            <li><Link href="/shop?type=print">Art prints</Link></li>
            <li><Link href="/shop?type=cards">Cards and paper</Link></li>
            <li><Link href="/shop?type=tote">Textiles</Link></li>
            <li><Link href="/shop?type=candles">Candles</Link></li>
            <li><Link href="/make#lino">Linocut supplies</Link></li>
            <li><Link href="/make#candles">Candle-making supplies</Link></li>
            <li><Link href="/gifting">Gifting and bulk orders</Link></li>
          </ul>
        </nav>
        <nav aria-label="Studio">
          <h2>Studio</h2>
          <ul>
            <li><Link href="/how-its-made">How it&apos;s made</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/contact#shipping">Shipping and returns</Link></li>
            <li><a href={`https://instagram.com/${site.instagram}`} rel="noopener noreferrer" target="_blank">Instagram</a></li>
          </ul>
        </nav>
      </div>
      <div className="wrap site-foot__base">
        <span>© {site.year} {site.name} · {site.tagline}</span>
        <span>Prices in Indian rupees, taxes included.</span>
      </div>
    </footer>
  );
}
