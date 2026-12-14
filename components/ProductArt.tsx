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
            <rect x="62" y="22" width="176" height="232" fill="#FBFAF6" stroke="#C9C1AE" strokeWidth="2" />
            <g transform="translate(80 40) scale(0.7)">
              <MotifShapes id={motif} />
            </g>
            <text x="82" y="232" fontSize="9" fontStyle="italic" fill="#3A4268">7/30</text>
            <path d="M178 230 q6 -8 12 0 t12 0 t12 -2" fill="none" stroke="#3A4268" strokeWidth="1.2" />
          </>
        );
      case "tote": {
        const indigo = variant === "indigo";
        const cloth = indigo ? INDIGO : "#EFE7D3";
        const inks = indigo
          ? { ink: "#F4F2EC", accent: MADDER, paper: INDIGO }
          : { ink: INDIGO, accent: MADDER, paper: "#EFE7D3" };
        return (
          <>
            <path d="M112 84 Q112 26 150 26 Q188 26 188 84" fill="none" stroke={indigo ? "#141B3D" : "#C9BB98"} strokeWidth="10" />
            <rect x="74" y="74" width="152" height="190" fill={cloth} stroke={indigo ? "#141B3D" : "#C9BB98"} strokeWidth="2" />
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
                  <MotifShapes id={motif} inks={{ ink: "#F4F2EC", accent: MADDER, paper: INDIGO }} />
                </g>
              </pattern>
            </defs>
            <rect x="40" y="36" width="220" height="220" rx="24" fill={INDIGO} />
            <rect x="40" y="36" width="220" height="220" rx="24" fill={`url(#${pid})`} />
            <rect x="40" y="36" width="220" height="220" rx="24" fill="none" stroke="#141B3D" strokeWidth="4" />
          </>
        );
      case "cards":
        return (
          <>
            <rect x="40" y="168" width="210" height="92" fill="#C9A97A" />
            <path d="M40 168 L145 222 L250 168" fill="none" stroke="#A88A5E" strokeWidth="2" />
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
            <rect x="82" y="22" width="16" height="236" fill="#141B3D" />
            <rect x="214" y="22" width="8" height="236" fill={MADDER} />
            <g transform="translate(108 74) scale(0.52)">
              <MotifShapes id={motif} inks={{ ink: "#F4F2EC", accent: MADDER, paper: INDIGO }} />
            </g>
          </>
        );
      case "towel":
        return (
          <>
            <defs>
              <pattern id={pid} width="46" height="46" patternUnits="userSpaceOnUse">
                <g transform="translate(2 2) scale(0.21)">
                  <MotifShapes id={motif} inks={{ ink: INDIGO, accent: MADDER, paper: "#F4F2EC" }} />
                </g>
              </pattern>
            </defs>
            <path d="M150 12 V26" stroke={INDIGO} strokeWidth="3" />
            <circle cx="150" cy="14" r="7" fill="none" stroke={INDIGO} strokeWidth="3" />
            <rect x="58" y="26" width="184" height="236" fill="#F4F2EC" stroke="#C9BB98" strokeWidth="2" />
            <rect x="58" y="44" width="184" height="6" fill={INDIGO} />
            <rect x="58" y="58" width="184" height="2" fill={INDIGO} />
            <rect x="60" y="196" width="180" height="46" fill={`url(#${pid})`} />
            <rect x="58" y="248" width="184" height="4" fill={INDIGO} />
          </>
        );
      case "candle":
        return (
          <>
            <circle cx="150" cy="58" r="38" fill={MADDER} opacity="0.1" />
            <path d="M150 34 C162 52 166 66 150 84 C134 66 138 52 150 34 Z" fill={MADDER} />
            <path d="M150 56 C155 64 156 72 150 80 C144 72 145 64 150 56 Z" fill={PAPER} />
            <path d="M150 84 V100" stroke="#2B2B2B" strokeWidth="3" strokeLinecap="round" />
            <rect x="88" y="92" width="124" height="170" rx="14" fill="#E4DED0" stroke="#C9C1AE" strokeWidth="2" />
            <rect x="96" y="100" width="108" height="154" rx="9" fill="#F7F1E3" />
            <rect x="88" y="150" width="124" height="94" fill={INDIGO} />
            <rect x="88" y="150" width="124" height="5" fill={MADDER} />
            <g transform="translate(115 160) scale(0.35)">
              <MotifShapes id={motif} inks={{ ink: "#F4F2EC", accent: MADDER, paper: INDIGO }} />
            </g>
            <rect x="98" y="104" width="6" height="40" rx="3" fill="#FFFFFF" opacity="0.6" />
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
            <rect x="36" y="30" width="200" height="220" fill="#F4F2EC" />
            <rect x="36" y="30" width="200" height="220" fill={`url(#${pid})`} />
            <rect x="36" y="30" width="200" height="220" fill="none" stroke="#C9BB98" strokeWidth="2" />
            <rect x="222" y="42" width="42" height="218" rx="4" fill={MADDER} />
            <ellipse cx="243" cy="42" rx="21" ry="7" fill="#A63E1F" />
            <ellipse cx="243" cy="42" rx="6" ry="2" fill="#E6E0D2" />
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
