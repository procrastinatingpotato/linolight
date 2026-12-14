/**
 * The six launch motifs, drawn on a 200 × 200 grid.
 * `ink` is the main block colour, `accent` the second ink,
 * `paper` is what shows through carved lines.
 */
export type MotifId = "chai" | "rickshaw" | "marigold" | "lotus" | "umbrella" | "peacock";

export type Inks = { ink: string; accent: string; paper: string };

export const INDIGO = "#1F2A5C";
export const MADDER = "#C8502A";
export const PAPER = "#FBFAF6";

export const defaultInks: Inks = { ink: INDIGO, accent: MADDER, paper: PAPER };

export function MotifShapes({ id, inks = defaultInks }: { id: MotifId; inks?: Inks }) {
  const { ink, accent, paper } = inks;
  switch (id) {
    case "chai":
      return (
        <g>
          <path d="M74 52 Q88 40 78 28 M100 52 Q114 40 104 26 M126 52 Q140 40 130 28" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M58 62 H142 L130 176 H70 Z" fill={ink} />
          <path d="M66 98 H134 L125 168 H75 Z" fill={accent} />
          <path d="M84 68 L88 172 M100 68 V172 M116 68 L112 172" stroke={paper} strokeWidth="4" />
          <path d="M40 186 H160" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case "rickshaw":
      return (
        <g>
          <path d="M38 66 Q40 44 70 42 H150 Q166 44 168 66 Z" fill={ink} />
          <path d="M34 66 H170 Q182 70 182 92 V142 H34 Z" fill={accent} />
          <path d="M58 76 H124 V128 H58 Z" fill={paper} />
          <path d="M66 112 H116" stroke={ink} strokeWidth="6" />
          <path d="M140 74 H172 V100 H140 Z" fill={paper} />
          <path d="M40 136 H176" stroke={paper} strokeWidth="3" strokeDasharray="8 6" />
          <circle cx="64" cy="148" r="20" fill={ink} />
          <circle cx="64" cy="148" r="8" fill={paper} />
          <circle cx="156" cy="148" r="20" fill={ink} />
          <circle cx="156" cy="148" r="8" fill={paper} />
          <path d="M24 172 H186" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case "marigold":
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill="none" stroke={accent} strokeWidth="18" strokeDasharray="0 20" strokeLinecap="round" />
          <circle cx="100" cy="100" r="80" fill={accent} />
          <circle cx="100" cy="100" r="64" fill="none" stroke={paper} strokeWidth="5" strokeDasharray="9 7" />
          <circle cx="100" cy="100" r="46" fill="none" stroke={paper} strokeWidth="5" strokeDasharray="7 6" />
          <circle cx="100" cy="100" r="28" fill={ink} />
          <circle cx="100" cy="100" r="20" fill="none" stroke={paper} strokeWidth="3" strokeDasharray="3 4" />
        </g>
      );
    case "lotus":
      return (
        <g>
          <path d="M100 40 Q130 90 100 140 Q70 90 100 40 Z" fill={accent} />
          <path d="M100 140 Q60 120 50 70 Q90 90 100 140 Z" fill={ink} />
          <path d="M100 140 Q140 120 150 70 Q110 90 100 140 Z" fill={ink} />
          <path d="M100 142 Q40 140 22 104 Q70 104 100 142 Z" fill={ink} />
          <path d="M100 142 Q160 140 178 104 Q130 104 100 142 Z" fill={ink} />
          <path d="M100 58 V126 M62 86 Q80 110 95 132 M138 86 Q120 110 105 132" fill="none" stroke={paper} strokeWidth="3" />
          <path d="M30 162 Q50 152 70 162 T110 162 T150 162 T190 162" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <path d="M10 180 Q30 170 50 180 T90 180 T130 180 T170 180" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        </g>
      );
    case "umbrella":
      return (
        <g>
          <path d="M30 20 L22 40 M60 14 L52 34 M150 18 L142 38 M178 30 L170 50 M20 74 L12 94 M184 80 L176 100 M36 130 L28 150 M170 140 L162 160" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M40 104 Q40 50 100 46 Q160 50 160 104 Q145 94 130 104 Q115 94 100 104 Q85 94 70 104 Q55 94 40 104 Z" fill={accent} />
          <path d="M100 48 V102 M100 48 Q70 60 70 102 M100 48 Q130 60 130 102" fill="none" stroke={paper} strokeWidth="3" />
          <path d="M100 104 V164 Q100 178 88 178 Q78 178 78 168" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="100" cy="190" rx="60" ry="6" fill={ink} />
        </g>
      );
    case "peacock":
      return (
        <g>
          <path d="M100 196 Q96 130 100 40" fill="none" stroke={ink} strokeWidth="4" />
          <path d="M98 184 L70 156 M98 174 L130 146 M98 164 L64 132 M99 154 L136 122 M99 144 L62 110 M99 136 L138 102 M100 128 L66 92" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="100" cy="70" rx="46" ry="58" fill={ink} />
          <ellipse cx="100" cy="70" rx="40" ry="52" fill="none" stroke={paper} strokeWidth="2" strokeDasharray="2 6" />
          <ellipse cx="100" cy="76" rx="30" ry="40" fill="none" stroke={paper} strokeWidth="5" />
          <ellipse cx="100" cy="80" rx="20" ry="27" fill={accent} />
          <ellipse cx="100" cy="86" rx="9" ry="12" fill={ink} />
        </g>
      );
  }
}

/** A motif on its own, scaled to fill its box. */
export function Motif({
  id,
  inks,
  label,
  className,
  mirrored = false,
}: {
  id: MotifId;
  inks?: Inks;
  label?: string;
  className?: string;
  mirrored?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g transform={mirrored ? "translate(200 0) scale(-1 1)" : undefined}>
        <MotifShapes id={id} inks={inks} />
      </g>
    </svg>
  );
}
