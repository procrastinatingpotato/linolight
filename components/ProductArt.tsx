"use client";

import { useId } from "react";
import { MotifShapes, INDIGO, MADDER, PAPER, type MotifId } from "./Motif";
import type { ProductType } from "@/lib/products";

type Props = {
  type: ProductType;
  motif: MotifId;
  variant?: string;
  label?: string;
  className?: string;
};

/** Flat linocut-style mock-ups of each product, drawn in SVG. */
export function ProductArt({ type, motif, variant, label, className }: Props) {
  const raw = useId();
  const pid = `p${raw.replace(/[^a-zA-Z0-9]/g, "")}`;

  const content = (() => {
    switch (type) {
      case "print":
        return (
          <>
            <rect x="62" y="22" width="176" height="232" fill="#FBFAF7" stroke="#D9D6CF" strokeWidth="2" />
            <g transform="translate(80 40) scale(0.7)">
              <MotifShapes id={motif} />
            </g>
            <text x="82" y="232" fontSize="9" fontStyle="italic" fill="#6B6B6B">7/30</text>
            <path d="M178 230 q6 -8 12 0 t12 0 t12 -2" fill="none" stroke="#6B6B6B" strokeWidth="1.2" />
          </>
        );
      case "tote": {
        const indigo = variant === "black";
        const cloth = indigo ? INDIGO : "#ECE9E2";
        const inks = indigo
          ? { ink: "#F4F2ED", accent: "#F4F2ED", paper: INDIGO }
          : { ink: INDIGO, accent: MADDER, paper: "#ECE9E2" };
        return (
          <>
            <path d="M112 84 Q112 26 150 26 Q188 26 188 84" fill="none" stroke={indigo ? "#000000" : "#D9D6CF"} strokeWidth="10" />
            <rect x="74" y="74" width="152" height="190" fill={cloth} stroke={indigo ? "#000000" : "#D9D6CF"} strokeWidth="2" />
            <g transform="translate(100 106) scale(0.5)">
              <MotifShapes id={motif} inks={inks} />
            </g>
          </>
        );
      }
      case "cushion":
        return (
          <>
            <defs>
              <pattern id={pid} width="52" height="52" patternUnits="userSpaceOnUse">
                <g transform="translate(4 4) scale(0.22)">
                  <MotifShapes id={motif} inks={{ ink: "#F4F2ED", accent: "#F4F2ED", paper: INDIGO }} />
                </g>
              </pattern>
            </defs>
            <rect x="40" y="36" width="220" height="220" rx="24" fill={INDIGO} />
            <rect x="40" y="36" width="220" height="220" rx="24" fill={`url(#${pid})`} />
            <rect x="40" y="36" width="220" height="220" rx="24" fill="none" stroke="#000000" strokeWidth="4" />
          </>
        );
      case "cards":
        return (
          <>
            <rect x="40" y="168" width="210" height="92" fill="#D9D6CF" />
            <path d="M40 168 L145 222 L250 168" fill="none" stroke="#A8A49C" strokeWidth="2" />
            <g transform="rotate(-9 110 130)">
              <rect x="48" y="44" width="118" height="160" fill={PAPER} stroke={INDIGO} strokeWidth="2" />
              <g transform="translate(62 70) scale(0.45)">
                <MotifShapes id={motif} />
              </g>
            </g>
            <g transform="rotate(5 190 120)">
              <rect x="134" y="36" width="118" height="160" fill={PAPER} stroke={INDIGO} strokeWidth="2" />
              <g transform="translate(148 62) scale(0.45)">
                <MotifShapes id={motif} inks={{ ink: MADDER, accent: INDIGO, paper: PAPER }} />
              </g>
            </g>
          </>
        );
      case "notebook":
        return (
          <>
            <rect x="82" y="22" width="156" height="236" rx="4" fill={INDIGO} />
            <rect x="82" y="22" width="16" height="236" fill="#000000" />
            <rect x="214" y="22" width="8" height="236" fill={MADDER} />
            <g transform="translate(108 74) scale(0.52)">
              <MotifShapes id={motif} inks={{ ink: "#F4F2ED", accent: "#F4F2ED", paper: INDIGO }} />
            </g>
          </>
        );
      case "towel":
        return (
          <>
            <defs>
              <pattern id={pid} width="46" height="46" patternUnits="userSpaceOnUse">
                <g transform="translate(2 2) scale(0.21)">
                  <MotifShapes id={motif} inks={{ ink: INDIGO, accent: MADDER, paper: "#F4F2ED" }} />
                </g>
              </pattern>
            </defs>
            <path d="M150 12 V26" stroke={INDIGO} strokeWidth="3" />
            <circle cx="150" cy="14" r="7" fill="none" stroke={INDIGO} strokeWidth="3" />
            <rect x="58" y="26" width="184" height="236" fill="#F4F2ED" stroke="#D9D6CF" strokeWidth="2" />
            <rect x="58" y="44" width="184" height="6" fill={INDIGO} />
            <rect x="58" y="58" width="184" height="2" fill={INDIGO} />
            <rect x="60" y="196" width="180" height="46" fill={`url(#${pid})`} />
            <rect x="58" y="248" width="184" height="4" fill={INDIGO} />
          </>
        );
      case "candle":
        return (
          <>
            <path d="M150 34 C162 52 166 66 150 84 C134 66 138 52 150 34 Z" fill={MADDER} />
            <path d="M150 56 C155 64 156 72 150 80 C144 72 145 64 150 56 Z" fill={PAPER} />
            <path d="M150 84 V100" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
            <rect x="88" y="92" width="124" height="170" rx="14" fill="#ECE9E2" stroke="#D9D6CF" strokeWidth="2" />
            <rect x="96" y="100" width="108" height="154" rx="9" fill="#FBFAF7" />
            <rect x="88" y="150" width="124" height="94" fill={INDIGO} />
            <rect x="88" y="150" width="124" height="5" fill={MADDER} />
            <g transform="translate(115 160) scale(0.35)">
              <MotifShapes id={motif} inks={{ ink: "#F4F2ED", accent: "#F4F2ED", paper: INDIGO }} />
            </g>
            <rect x="98" y="104" width="6" height="40" rx="3" fill="#FFFFFF" opacity="0.6" />
          </>
        );
      case "minicandle":
        return (
          <>
            <Flame x={150} y={116} s={0.8} />
            <path d="M150 116 V132" stroke={WICK} strokeWidth="3" strokeLinecap="round" />
            <Jar x={100} y={130} w={100} h={120} motif={motif} />
          </>
        );
      case "tealights":
        return (
          <>
            <defs>
              <pattern id={pid} width="40" height="40" patternUnits="userSpaceOnUse">
                <g transform="translate(4 4) scale(0.16)">
                  <MotifShapes id={motif} />
                </g>
              </pattern>
            </defs>
            <g transform="rotate(-8 150 90)">
              <rect x="70" y="30" width="160" height="110" rx="4" fill={INDIGO} />
              <g transform="translate(115 44) scale(0.35)">
                <MotifShapes id={motif} inks={LIGHT} />
              </g>
            </g>
            {[82, 127, 172, 217].map((cx) => (
              <g key={cx}>
                <Flame x={cx} y={146} s={0.34} />
                <path d={`M${cx} 146 V153`} stroke={WICK} strokeWidth="2" />
                <rect x={cx - 19} y={150} width="38" height="24" rx="3" fill={METAL} />
                <ellipse cx={cx} cy={153} rx="16" ry="4" fill={WAX} />
              </g>
            ))}
            <rect x="46" y="170" width="208" height="84" fill={PAPER} stroke={INDIGO} strokeWidth="3" />
            <rect x="48" y="200" width="204" height="52" fill={`url(#${pid})`} />
            <rect x="48" y="192" width="204" height="5" fill={MADDER} />
          </>
        );
      case "giftbox":
        return (
          <>
            <g transform="rotate(10 220 80)">
              <rect x="150" y="24" width="130" height="110" fill={PAPER} stroke={GLASS_EDGE} strokeWidth="2" />
              <g transform="translate(177 36) scale(0.38)">
                <MotifShapes id={motif} />
              </g>
            </g>
            <Flame x={109} y={86} s={0.55} />
            <path d="M109 86 V98" stroke={WICK} strokeWidth="3" strokeLinecap="round" />
            <Jar x={66} y={96} w={86} h={108} motif={motif} />
            <g transform="rotate(-6 205 150)">
              <rect x="168" y="96" width="74" height="100" fill={PAPER} stroke={INDIGO} strokeWidth="2" />
              <g transform="translate(177 110) scale(0.28)">
                <MotifShapes id={motif} inks={{ ink: MADDER, accent: INDIGO, paper: PAPER }} />
              </g>
            </g>
            <rect x="40" y="168" width="220" height="92" fill={KRAFT} />
            <rect x="40" y="168" width="220" height="8" fill={KRAFT_DARK} />
            <rect x="140" y="168" width="20" height="92" fill={MADDER} />
            <ellipse cx="136" cy="166" rx="18" ry="8" transform="rotate(-20 136 166)" fill={MADDER} />
            <ellipse cx="164" cy="166" rx="18" ry="8" transform="rotate(20 164 166)" fill={MADDER} />
            <circle cx="150" cy="168" r="6" fill="#000000" />
          </>
        );
      case "linokit":
      case "candlekit": {
        const lino = type === "linokit";
        return (
          <>
            <rect x="40" y="22" width="220" height="96" rx="4" fill={INDIGO} />
            <g transform="translate(56 32) scale(0.38)">
              <MotifShapes id={motif} inks={LIGHT} />
            </g>
            <text x="146" y="66" fill={PAPER} fontSize="17" fontWeight="800" style={{ fontFamily: "var(--display)" }}>
              {lino ? "LINOCUT KIT" : "CANDLE KIT"}
            </text>
            <text x="146" y="86" fill="#A8A49C" fontSize="11" style={{ fontFamily: "var(--body)" }}>
              Lino &amp; Light
            </text>
            <rect x="40" y="118" width="220" height="140" fill="#ECE9E2" stroke={INDIGO} strokeWidth="3" />
            {lino ? (
              <>
                <rect x="54" y="132" width="96" height="112" fill={LINO} stroke={LINO_EDGE} strokeWidth="2" />
                <g transform="translate(62 148) scale(0.4)" opacity="0.55">
                  <MotifShapes id={motif} inks={{ ink: "#3A3A3A", accent: "#3A3A3A", paper: LINO }} />
                </g>
                <g transform="rotate(-18 208 165)">
                  <rect x="166" y="158" width="58" height="14" rx="7" fill={WOOD} />
                  <rect x="224" y="160" width="6" height="10" fill={METAL_DARK} />
                  <rect x="230" y="162" width="20" height="6" fill={METAL} />
                  <path d="M250 162 L258 165 L250 168 Z" fill={METAL} />
                </g>
                <path d="M228 227 L252 200" stroke={WOOD_DARK} strokeWidth="6" strokeLinecap="round" />
                <rect x="166" y="214" width="62" height="26" rx="13" fill="#141414" />
                <rect x="172" y="219" width="50" height="4" rx="2" fill="#3A3A3A" />
              </>
            ) : (
              <>
                <rect x="54" y="132" width="80" height="112" rx="6" fill={KRAFT} />
                <rect x="54" y="132" width="80" height="14" rx="3" fill={KRAFT_DARK} />
                <rect x="64" y="172" width="60" height="34" fill={PAPER} stroke={INDIGO} strokeWidth="1.5" />
                <text x="94" y="193" textAnchor="middle" fill={INDIGO} fontSize="10" fontWeight="800" style={{ fontFamily: "var(--display)" }}>
                  SOY WAX
                </text>
                <path d="M169 150 V128" stroke={WICK_LIGHT} strokeWidth="3" />
                <rect x="164" y="146" width="10" height="5" fill={METAL_DARK} />
                <Jar x={144} y={150} w={50} h={90} motif={motif} wax={false} />
                <Jar x={202} y={150} w={50} h={90} motif={motif} wax={false} />
              </>
            )}
          </>
        );
      }
      case "gouges":
        return (
          <>
            <rect x="44" y="176" width="212" height="86" rx="6" fill="#ECE9E2" stroke="#D9D6CF" strokeWidth="2" />
            {(["v", "v", "u", "u", "k"] as const).map((tip, i) => {
              const x = 74 + i * 38;
              return (
                <g key={i}>
                  <rect x={x - 5} y="200" width="10" height="50" rx="2" fill={METAL} />
                  {tip === "v" && <path d={`M${x - 5} 200 L${x} 188 L${x + 5} 200 Z`} fill={METAL} />}
                  {tip === "u" && <path d={`M${x - 5} 200 Q${x} 186 ${x + 5} 200 Z`} fill={METAL} />}
                  {tip === "k" && <path d={`M${x - 5} 200 L${x + 5} 186 L${x + 5} 200 Z`} fill={METAL} />}
                </g>
              );
            })}
            <g transform="rotate(-24 150 110)">
              <rect x="44" y="98" width="130" height="26" rx="13" fill={WOOD} />
              <path d="M60 106 q30 -4 60 0 M66 116 q30 4 70 0" stroke={WOOD_DARK} strokeWidth="1.5" fill="none" />
              <rect x="172" y="101" width="14" height="20" fill={METAL_DARK} />
              <rect x="186" y="106" width="46" height="10" fill={METAL} />
              <path d="M232 106 L248 111 L232 116 Z" fill={METAL} />
            </g>
          </>
        );
      case "blocks":
        return (
          <>
            {[0, 1, 2, 3].map((i) => {
              const x = 56 + i * 16;
              const y = 36 + i * 18;
              return (
                <g key={i}>
                  <rect x={x} y={y + 5} width="150" height="160" fill={LINO_EDGE} />
                  <rect x={x} y={y} width="150" height="160" fill={LINO} stroke={LINO_EDGE} strokeWidth="2" />
                </g>
              );
            })}
            <path d="M130 150 q20 -14 40 0 t40 0 M136 176 q18 10 36 0 M150 204 l30 -16" stroke="#ECE9E2" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        );
      case "brayer":
        return (
          <>
            <rect x="40" y="200" width="220" height="56" fill="#ECE9E2" stroke={GLASS_EDGE} strokeWidth="2" />
            <rect x="60" y="210" width="150" height="36" rx="4" fill={INDIGO} />
            <path d="M66 222 H204 M66 234 H204" stroke="#3A3A3A" strokeWidth="2" />
            <path d="M68 172 H58 V134 Q58 120 72 116 L166 86" stroke={METAL_DARK} strokeWidth="6" fill="none" strokeLinejoin="round" />
            <path d="M222 172 H232 V134 Q232 120 218 116 L174 86" stroke={METAL_DARK} strokeWidth="6" fill="none" strokeLinejoin="round" />
            <path d="M170 86 L236 30" stroke={WOOD} strokeWidth="18" strokeLinecap="round" />
            <rect x="66" y="148" width="158" height="52" rx="26" fill="#141414" />
            <rect x="80" y="156" width="130" height="6" rx="3" fill="#3A3A3A" />
          </>
        );
      case "ink": {
        const colour = { black: "#141414", grey: "#6B6B6B", white: "#FBFAF7" }[variant ?? "black"] ?? "#141414";
        const edge = variant === "white" ? "#141414" : "none";
        return (
          <>
            <ellipse cx="196" cy="236" rx="56" ry="14" fill={colour} stroke={edge} />
            <circle cx="126" cy="240" r="6" fill={colour} stroke={edge} />
            <circle cx="108" cy="232" r="3.5" fill={colour} stroke={edge} />
            <g transform="rotate(-16 150 140)">
              <rect x="56" y="110" width="16" height="60" fill={METAL} />
              <path d="M56 114 h16 M56 122 h16 M56 130 h16" stroke={METAL_DARK} strokeWidth="2" />
              <rect x="72" y="110" width="128" height="60" fill={PAPER} stroke={GLASS_EDGE} strokeWidth="2" />
              <rect x="88" y="118" width="98" height="44" fill={colour} stroke={edge} />
              <text x="137" y="146" textAnchor="middle" fill={variant === "white" ? INDIGO : PAPER} fontSize="15" fontWeight="800" style={{ fontFamily: "var(--display)" }}>
                INK
              </text>
              <path d="M200 110 L230 126 V154 L200 170 Z" fill="#ECE9E2" stroke={GLASS_EDGE} strokeWidth="2" />
              <rect x="230" y="132" width="10" height="16" fill={METAL} />
              <rect x="240" y="128" width="22" height="24" rx="3" fill="#141414" />
            </g>
          </>
        );
      }
      case "wax":
        return (
          <>
            {[
              [62, 248], [86, 258], [220, 252], [240, 242], [200, 262], [104, 244], [252, 260],
            ].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx="9" ry="4" transform={`rotate(${i * 37} ${x} ${y})`} fill={WAX} stroke="#D9D6CF" />
            ))}
            <rect x="80" y="40" width="140" height="196" rx="8" fill={KRAFT} />
            <rect x="80" y="40" width="140" height="22" rx="4" fill={KRAFT_DARK} />
            <rect x="100" y="110" width="100" height="72" fill={PAPER} stroke={INDIGO} strokeWidth="2" />
            <text x="150" y="142" textAnchor="middle" fill={INDIGO} fontSize="16" fontWeight="800" style={{ fontFamily: "var(--display)" }}>
              SOY WAX
            </text>
            <text x="150" y="166" textAnchor="middle" fill={MADDER} fontSize="13" fontWeight="700" style={{ fontFamily: "var(--body)" }}>
              1 kg
            </text>
          </>
        );
      case "wicks":
        return (
          <>
            {Array.from({ length: 9 }, (_, i) => {
              const top = 150 + (i - 4) * 16;
              const bottom = 150 + (i - 4) * 7;
              return (
                <g key={i}>
                  <path d={`M${top} 40 L${bottom} 228`} stroke="#A8A49C" strokeWidth="3.5" strokeLinecap="round" />
                  <rect x={bottom - 6} y="226" width="12" height="7" fill={METAL_DARK} />
                </g>
              );
            })}
            <rect x="110" y="128" width="80" height="12" rx="6" fill={MADDER} />
          </>
        );
      case "jars":
        return (
          <>
            <Jar x={44} y={110} w={66} h={124} motif={motif} wax={false} />
            <Jar x={117} y={88} w={66} h={146} motif="lotus" wax={false} />
            <Jar x={190} y={110} w={66} h={124} motif="marigold" wax={false} />
          </>
        );
      case "wrap":
        return (
          <>
            <defs>
              <pattern id={pid} width="44" height="44" patternUnits="userSpaceOnUse">
                <g transform="translate(4 4) scale(0.18)">
                  <MotifShapes id={motif} />
                </g>
              </pattern>
            </defs>
            <rect x="36" y="30" width="200" height="220" fill="#F4F2ED" />
            <rect x="36" y="30" width="200" height="220" fill={`url(#${pid})`} />
            <rect x="36" y="30" width="200" height="220" fill="none" stroke="#D9D6CF" strokeWidth="2" />
            <rect x="222" y="42" width="42" height="218" rx="4" fill={MADDER} />
            <ellipse cx="243" cy="42" rx="21" ry="7" fill="#000000" />
            <ellipse cx="243" cy="42" rx="6" ry="2" fill="#ECE9E2" />
          </>
        );
    }
  })();

  return (
    <svg
      viewBox="0 0 300 280"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {content}
    </svg>
  );
}

const LIGHT = { ink: "#F4F2ED", accent: "#F4F2ED", paper: INDIGO };
const WAX = "#FBFAF7";
const WICK = "#141414";
const WICK_LIGHT = "#A8A49C";
const GLASS = "#ECE9E2";
const GLASS_EDGE = "#D9D6CF";
const METAL = "#D9D6CF";
const METAL_DARK = "#6B6B6B";
const KRAFT = "#D9D6CF";
const KRAFT_DARK = "#A8A49C";
const LINO = "#A8A49C";
const LINO_EDGE = "#6B6B6B";
const WOOD = "#6B6B6B";
const WOOD_DARK = "#3A3A3A";

/** Candle flame sitting on a wick top at (x, y). */
function Flame({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -50 C12 -32 16 -18 0 0 C-16 -18 -12 -32 0 -50 Z" fill={MADDER} />
      <path d="M0 -28 C5 -20 6 -12 0 -4 C-6 -12 -5 -20 0 -28 Z" fill={PAPER} />
    </g>
  );
}

/** Glass jar with an indigo linocut label; optionally filled with wax. */
function Jar({ x, y, w, h, motif, wax = true }: { x: number; y: number; w: number; h: number; motif: MotifId; wax?: boolean }) {
  const ly = y + h * 0.34;
  const lh = h * 0.55;
  const ms = Math.min(lh * 0.8, w * 0.8) / 200;
  const mx = x + w / 2 - 100 * ms;
  const my = ly + (lh - 200 * ms) / 2 + 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={Math.min(14, w * 0.14)} fill={GLASS} stroke={GLASS_EDGE} strokeWidth="2" />
      {wax && <rect x={x + 6} y={y + 8} width={w - 12} height={h - 14} rx="8" fill={WAX} />}
      <rect x={x} y={ly} width={w} height={lh} fill={INDIGO} />
      <rect x={x} y={ly} width={w} height="4" fill={MADDER} />
      <g transform={`translate(${mx} ${my}) scale(${ms})`}>
        <MotifShapes id={motif} inks={LIGHT} />
      </g>
      <rect x={x + 7} y={y + 10} width="5" height={h * 0.22} rx="2.5" fill="#FFFFFF" opacity="0.6" />
    </g>
  );
}
