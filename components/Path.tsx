"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/** What a visitor is here for. Shapes what the site shows first; never hides anything. */
export type PathId = "shop" | "lino" | "candle";

export const PATH_KEY = "lino-light-path";

export const paths: { id: PathId; label: string; short: string; line: string; go: { href: string; label: string } }[] = [
  {
    id: "shop",
    label: "I'm shopping",
    short: "Shopping",
    line: "Prints, textiles and candles, ready to keep or gift.",
    go: { href: "/shop", label: "Shop all pieces" },
  },
  {
    id: "lino",
    label: "I carve lino",
    short: "Linocut",
    line: "Gouges, blocks, inks and a starter kit for your first print.",
    go: { href: "/make#lino", label: "Linocut supplies" },
  },
  {
    id: "candle",
    label: "I make candles",
    short: "Candle making",
    line: "Soy wax, wicks, labelled jars and a kit for your first pour.",
    go: { href: "/make#candles", label: "Candle-making supplies" },
  },
];

const isPath = (v: unknown): v is PathId => v === "shop" || v === "lino" || v === "candle";

/**
 * Runs before first paint (inlined in <head>) so a returning visitor's choice
 * is on <html data-path> straight away and nothing jumps.
 */
export const pathBootScript = `try{var p=localStorage.getItem("${PATH_KEY}");if(p==="shop"||p==="lino"||p==="candle")document.documentElement.dataset.path=p}catch(e){}`;

type Ctx = { path: PathId | null; setPath: (p: PathId | null) => void };
const PathContext = createContext<Ctx>({ path: null, setPath: () => {} });

export function PathProvider({ children }: { children: ReactNode }) {
  const [path, setState] = useState<PathId | null>(null);

  useEffect(() => {
    const p = document.documentElement.dataset.path;
    if (isPath(p)) setState(p);
  }, []);

  const setPath = useCallback((p: PathId | null) => {
    setState(p);
    if (p) document.documentElement.dataset.path = p;
    else delete document.documentElement.dataset.path;
    try {
      if (p) localStorage.setItem(PATH_KEY, p);
      else localStorage.removeItem(PATH_KEY);
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
  }, []);

  return <PathContext.Provider value={{ path, setPath }}>{children}</PathContext.Provider>;
}

export const usePath = () => useContext(PathContext);

export function PathIcon({ id }: { id: PathId }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="path-icon">
      {id === "shop" && (
        <>
          <path d="M9 14h22l-2 20H11L9 14z" fill="currentColor" opacity="0.14" />
          <path d="M9 14h22l-2 20H11L9 14z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M15 14v-3a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {id === "lino" && (
        <>
          <rect x="6" y="22" width="28" height="12" rx="2" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="2.4" />
          <path d="M11 28q4-4 8 0t8 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M27 5l-9 13" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M18 18l-2 3" stroke="#C8502A" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {id === "candle" && (
        <>
          <path d="M20 4c4 5 5 9 0 13c-5-4-4-8 0-13z" fill="#C8502A" />
          <path d="M20 17v4" stroke="currentColor" strokeWidth="2" />
          <rect x="11" y="21" width="18" height="15" rx="3" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="2.4" />
        </>
      )}
    </svg>
  );
}

/** The big three-way choice in the home hero. */
export function PathChooser({ scrollTo }: { scrollTo?: string }) {
  const { path, setPath } = usePath();

  const choose = (id: PathId) => {
    setPath(id);
    if (scrollTo) {
      const el = document.getElementById(scrollTo);
      if (el) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(() => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 60);
      }
    }
  };

  return (
    <div className="chooser">
      <p className="chooser__q" id="chooser-q">
        What brings you here?
      </p>
      <div className="chooser__opts" role="group" aria-labelledby="chooser-q">
        {paths.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`chooser__opt chooser__opt--${p.id}`}
            aria-pressed={path === p.id}
            onClick={() => choose(p.id)}
          >
            <PathIcon id={p.id} />
            <span className="chooser__label">{p.label}</span>
            <span className="chooser__line">{p.line}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Slim bar under the header once a choice is made: switch paths or jump to
 * your section from any page. Hidden by CSS until <html data-path> is set.
 */
export function PathBar() {
  const { path, setPath } = usePath();
  const current = paths.find((p) => p.id === path);

  return (
    <div className="pathbar" role="region" aria-label="Your interest">
      <div className="wrap pathbar__row">
        <span className="pathbar__label">Showing first:</span>
        <div className="pathbar__opts" role="radiogroup" aria-label="What you're here for">
          {paths.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={path === p.id}
              className={`pathbar__opt pathbar__opt--${p.id}`}
              onClick={() => setPath(p.id)}
            >
              {p.short}
            </button>
          ))}
        </div>
        {current && (
          <Link href={current.go.href} className="pathbar__go">
            {current.go.label} <span aria-hidden="true">→</span>
          </Link>
        )}
        <button type="button" className="pathbar__clear" onClick={() => setPath(null)}>
          Show everything
        </button>
      </div>
    </div>
  );
}

/** Renders named sections in the order that suits the visitor's path. */
export function PathOrder({
  sections,
  order,
}: {
  sections: Record<string, ReactNode>;
  order: Record<PathId | "default", string[]>;
}) {
  const { path } = usePath();
  const keys = order[path ?? "default"];
  return (
    <>
      {keys.map((k) => (
        <div key={k} className="flow-item">
          {sections[k]}
        </div>
      ))}
    </>
  );
}
