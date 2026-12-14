"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./Cart";
import { Logo } from "./Logo";
import { getProduct } from "@/lib/products";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/make", label: "Make" },
  { href: "/how-its-made", label: "How it's made" },
  { href: "/gifting", label: "Gifting" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { count, setOpen } = useCart();
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [bump, setBump] = useState(false);

  useEffect(() => setMenu(false), [path]);
  // Supply product pages live under /shop/ but belong to Make.
  const section = path.startsWith("/shop/") && getProduct(path.split("/")[2])?.craft ? "/make" : path;
  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 450);
    return () => window.clearTimeout(t);
  }, [count]);

  return (
    <header className="site-head">
      <div className="wrap site-head__row">
        <Link href="/" className="brand" aria-label="Lino & Light, home">
          <Logo />
          <span className="brand__name">Lino &amp; Light</span>
        </Link>

        <nav aria-label="Main" className={`site-nav${menu ? " is-open" : ""}`} id="site-nav">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={section.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="site-head__actions">
          <button type="button" className={`bag-btn${bump ? " is-bumped" : ""}`} onClick={() => setOpen(true)} aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 8h14l-1 13H6L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && <span className="bag-btn__count">{count}</span>}
          </button>
          <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu((m) => !m)}>
            <span className="sr-only">Menu</span>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              {menu ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
