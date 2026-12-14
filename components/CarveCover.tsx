"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * An inked lino block laid over its children. Moving a mouse or pen over it
 * carves gouge strokes out of the block; on touch screens scrolling carves it.
 * Once enough is cut away the block peels off like a pulled print.
 */

const INK = "#1F2A5C";
const LINO = "#B49A76";
const CELL = 22;
const FINISH_AT = 0.28;

type Pt = { x: number; y: number };
type Chip = { x: number; y: number; vx: number; vy: number; r: number; a: number; life: number; color: string };

export function CarveCover({
  children,
  hint = "Move your cursor to carve",
  touchHint = "Scroll to carve",
}: {
  children: React.ReactNode;
  hint?: string;
  touchHint?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLCanvasElement>(null);
  const chipRef = useRef<HTMLCanvasElement>(null);
  const toolRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ssr" | "live" | "peeling" | "done">("ssr");
  const [started, setStarted] = useState(false);
  const [touch, setTouch] = useState(false);

  const s = useRef({
    w: 0,
    h: 0,
    dpr: 1,
    grid: new Uint8Array(0),
    cols: 0,
    rows: 0,
    carved: 0,
    last: null as Pt | null,
    chips: [] as Chip[],
    raf: 0,
    done: false,
    scripted: 0,
  });

  const finish = useCallback(() => {
    const st = s.current;
    if (st.done) return;
    st.done = true;
    setState("peeling");
    window.setTimeout(() => setState("done"), 1100);
  }, []);

  /* ---------- drawing ---------- */

  const paintBlock = useCallback(() => {
    const c = blockRef.current;
    const st = s.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, st.w, st.h);
    // Lino grain: faint, wavy horizontal streaks.
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < Math.floor(st.h / 3); i++) {
      const y = rnd() * st.h;
      const x = rnd() * st.w;
      const len = 40 + rnd() * 220;
      ctx.strokeStyle = `rgba(255,255,255,${0.015 + rnd() * 0.035})`;
      ctx.lineWidth = 0.6 + rnd() * 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len / 2, y + (rnd() - 0.5) * 6, x + len, y + (rnd() - 0.5) * 4);
      ctx.stroke();
    }
    // A thin bevel round the block's edge.
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, st.w - 6, st.h - 6);
  }, []);

  const markGrid = useCallback((p: Pt, r: number) => {
    const st = s.current;
    const c0 = Math.max(0, Math.floor((p.x - r) / CELL));
    const c1 = Math.min(st.cols - 1, Math.floor((p.x + r) / CELL));
    const r0 = Math.max(0, Math.floor((p.y - r) / CELL));
    const r1 = Math.min(st.rows - 1, Math.floor((p.y + r) / CELL));
    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const i = row * st.cols + col;
        if (!st.grid[i]) {
          const cx = col * CELL + CELL / 2;
          const cy = row * CELL + CELL / 2;
          if ((cx - p.x) ** 2 + (cy - p.y) ** 2 <= (r + CELL / 2) ** 2) {
            st.grid[i] = 1;
            st.carved++;
          }
        }
      }
    }
  }, []);

  const spawnChips = useCallback((p: Pt, dx: number, dy: number, n: number) => {
    const st = s.current;
    const len = Math.hypot(dx, dy) || 1;
    for (let i = 0; i < n; i++) {
      const spread = (Math.random() - 0.5) * 2.2;
      const speed = 1.5 + Math.random() * 3.5;
      st.chips.push({
        x: p.x,
        y: p.y,
        vx: (dx / len) * speed + spread,
        vy: (dy / len) * speed - 1.5 - Math.random() * 2,
        r: 1.5 + Math.random() * 3.5,
        a: Math.random() * Math.PI,
        life: 1,
        color: Math.random() < 0.7 ? LINO : INK,
      });
    }
    if (st.chips.length > 260) st.chips.splice(0, st.chips.length - 260);
  }, []);

  const carve = useCallback(
    (a: Pt, b: Pt, width: number, chips = true) => {
      const c = blockRef.current;
      const st = s.current;
      if (!c || st.done) return;
      const ctx = c.getContext("2d")!;
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000";
      ctx.fillStyle = "#000";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Main gouge cut.
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      // Rough, torn edges along the cut.
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      const nx = -dy / (len || 1);
      const ny = dx / (len || 1);
      const steps = Math.max(1, Math.floor(len / 6));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = a.x + dx * t;
        const py = a.y + dy * t;
        for (const side of [-1, 1]) {
          const off = (width / 2) * (0.85 + Math.random() * 0.3);
          ctx.beginPath();
          ctx.arc(px + nx * off * side, py + ny * off * side, 1 + Math.random() * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        markGrid({ x: px, y: py }, width / 2);
      }
      if (chips && len > 2) spawnChips(b, dx, dy, Math.min(4, 1 + Math.floor(len / 12)));
      if (st.carved / (st.cols * st.rows) >= FINISH_AT) finish();
    },
    [finish, markGrid, spawnChips],
  );

  /* ---------- set-up ---------- */

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      s.current.done = true;
      setState("done");
      return;
    }
    setTouch(window.matchMedia("(hover: none)").matches);
    setState("live");
  }, []);

  useEffect(() => {
    if (state !== "live") return;
    const wrap = wrapRef.current!;
    const block = blockRef.current!;
    const chip = chipRef.current!;
    const st = s.current;

    const size = () => {
      const r = wrap.getBoundingClientRect();
      if (Math.round(r.width) === st.w && Math.round(r.height) === st.h) return;
      st.w = Math.round(r.width);
      st.h = Math.round(r.height);
      st.dpr = Math.min(2, window.devicePixelRatio || 1);
      for (const c of [block, chip]) {
        c.width = st.w * st.dpr;
        c.height = st.h * st.dpr;
        c.getContext("2d")!.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      }
      st.cols = Math.ceil(st.w / CELL);
      st.rows = Math.ceil(st.h / CELL);
      st.grid = new Uint8Array(st.cols * st.rows);
      st.carved = 0;
      paintBlock();
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(wrap);

    // Chip particles.
    const tick = () => {
      const ctx = chip.getContext("2d")!;
      ctx.clearRect(0, 0, st.w, st.h);
      for (const p of st.chips) {
        p.vy += 0.18;
        p.vx *= 0.98;
        p.x += p.vx;
        p.y += p.vy;
        p.a += 0.2;
        p.life -= 0.018;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      st.chips = st.chips.filter((p) => p.life > 0 && p.y < st.h + 20);
      st.raf = requestAnimationFrame(tick);
    };
    st.raf = requestAnimationFrame(tick);

    // An opening flourish: three quick scripted cuts that show what to do.
    const intro = [
      (t: number) => ({ x: st.w * (0.08 + 0.5 * t), y: st.h * (0.3 + 0.05 * Math.sin(t * 9)) }),
      (t: number) => ({ x: st.w * (0.12 + 0.42 * t), y: st.h * (0.42 + 0.05 * Math.sin(t * 8 + 1)) }),
      (t: number) => ({ x: st.w * (0.1 + 0.3 * t), y: st.h * (0.54 + 0.04 * Math.sin(t * 7 + 2)) }),
    ];
    let introRaf = 0;
    const t0 = performance.now() + 500;
    const D = 650;
    const prev: (Pt | null)[] = [null, null, null];
    const run = (now: number) => {
      let active = false;
      intro.forEach((f, i) => {
        const t = (now - t0 - i * 380) / D;
        if (t < 0) {
          active = true;
          return;
        }
        if (t > 1) return;
        active = true;
        const p = f(t);
        if (prev[i]) carve(prev[i]!, p, 26);
        prev[i] = p;
      });
      if (active && !st.done) introRaf = requestAnimationFrame(run);
    };
    introRaf = requestAnimationFrame(run);

    // Scroll carving (all devices; the main way on touch screens).
    const sweeps = 14;
    const sweepPath = (k: number, t: number): Pt => {
      const y = st.h * ((k + 0.5) / sweeps);
      const dir = k % 2 ? -1 : 1;
      const x = dir > 0 ? st.w * (-0.05 + 1.1 * t) : st.w * (1.05 - 1.1 * t);
      return { x, y: y + Math.sin(t * 12 + k) * 10 };
    };
    let scrolled = 0;
    const onScroll = () => {
      if (st.done) return;
      const r = wrap.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -r.top / (r.height * 0.55)));
      const target = progress * sweeps;
      const steps = 24;
      while (scrolled < target) {
        const next = Math.min(target, scrolled + 1 / steps);
        const k = Math.floor(scrolled);
        if (k >= sweeps) break;
        const a = sweepPath(k, scrolled - k);
        const b = sweepPath(k, Math.min(1, next - k));
        carve(a, b, st.h / sweeps + 14, Math.random() < 0.3);
        scrolled = next;
      }
      if (progress >= 0.98) finish();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ro.disconnect();
      cancelAnimationFrame(st.raf);
      cancelAnimationFrame(introRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [state, carve, finish, paintBlock]);

  /* ---------- pointer ---------- */

  const onPointerMove = (e: React.PointerEvent) => {
    const st = s.current;
    const r = wrapRef.current!.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (toolRef.current) {
      toolRef.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
      toolRef.current.style.opacity = "1";
    }
    if (e.pointerType === "touch") return;
    if (!started) setStarted(true);
    if (st.last) {
      const speed = Math.hypot(p.x - st.last.x, p.y - st.last.y);
      const width = Math.max(26, Math.min(58, 26 + speed * 0.5));
      carve(st.last, p, width);
    }
    st.last = p;
  };

  const onPointerLeave = () => {
    s.current.last = null;
    if (toolRef.current) toolRef.current.style.opacity = "0";
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return;
    // A tap on a touch screen digs out a small burst.
    const r = wrapRef.current!.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top };
    setStarted(true);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      carve(p, { x: p.x + Math.cos(ang) * 34, y: p.y + Math.sin(ang) * 34 }, 26);
    }
  };

  const showCover = state !== "done";

  return (
    <div
      ref={wrapRef}
      className="carve"
      data-state={state}
      onFocusCapture={() => state === "live" && finish()}
    >
      {children}
      {showCover && (
        <div
          className="carve__cover"
          aria-hidden="true"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          onPointerDown={onPointerDown}
        >
          <canvas ref={blockRef} className="carve__block" />
          <canvas ref={chipRef} className="carve__chips" />
          {!touch && (
            <div ref={toolRef} className="carve__tool">
              <svg viewBox="0 0 64 64" width="64" height="64">
                <path d="M4 4 L14 6 L12 14 Z" fill="#E6E0D2" />
                <path d="M13 7 L40 34 L34 40 L7 13 Z" fill="#C9CCD6" stroke="#141B3D" strokeWidth="1" />
                <path d="M34 30 L60 56 Q62 62 56 60 L30 34 Z" fill="#B46A3A" stroke="#5E3317" strokeWidth="1.2" />
              </svg>
            </div>
          )}
          <p className={`carve__hint${started ? " is-gone" : ""}`}>
            <span className="carve__hint-icon" />
            {touch ? touchHint : hint}
          </p>
        </div>
      )}
      {showCover && (
        <button type="button" className="carve__skip" onClick={finish}>
          Skip carving
        </button>
      )}
    </div>
  );
}
