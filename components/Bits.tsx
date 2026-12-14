/** A tapered gouge cut, used as a heading underline. */
export function CutLine() {
  return (
    <svg className="cut-line" viewBox="0 0 140 14" aria-hidden="true">
      <path d="M2 8 Q10 2 22 5 L136 6 Q138 7 136 8 L22 10 Q10 13 2 8 Z" fill="currentColor" />
    </svg>
  );
}

export type StepIconId = "sketch" | "carve" | "ink" | "pull";

/** Simple tool icons for the four steps of making a print. */
export function StepIcon({ id }: { id: StepIconId }) {
  const common = {
    className: "step__icon",
    viewBox: "0 0 56 56",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (id) {
    case "sketch":
      return (
        <svg {...common}>
          <rect x="8" y="10" width="34" height="38" rx="2" />
          <path d="M16 36 Q22 22 28 30 T38 20" />
          <path d="M40 6 L50 16 L30 36 L22 38 L24 30 Z" fill="#C8502A" stroke="none" />
        </svg>
      );
    case "carve":
      return (
        <svg {...common}>
          <rect x="6" y="28" width="44" height="20" rx="2" fill="#B49A76" stroke="none" />
          <path d="M12 38 L28 34 L44 38" stroke="#1F2A5C" />
          <path d="M14 8 L36 30" />
          <path d="M6 4 L16 6 L14 12 Z" fill="currentColor" />
          <path d="M34 22 L48 36" strokeWidth="6" stroke="#C8502A" />
        </svg>
      );
    case "ink":
      return (
        <svg {...common}>
          <rect x="10" y="8" width="36" height="14" rx="7" fill="#1F2A5C" stroke="none" />
          <path d="M28 22 V32 H44 V48" />
          <path d="M6 46 H38" strokeWidth="4" stroke="#C8502A" />
        </svg>
      );
    case "pull":
      return (
        <svg {...common}>
          <rect x="8" y="30" width="40" height="18" rx="2" fill="#1F2A5C" stroke="none" />
          <path d="M8 30 Q18 6 46 10 L48 30" fill="#FBFAF6" />
          <path d="M22 18 Q28 14 34 18" stroke="#C8502A" />
        </svg>
      );
  }
}

export const steps: { id: StepIconId; title: string; text: string }[] = [
  { id: "sketch", title: "Sketch", text: "The design is drawn, then traced onto the lino in reverse." },
  { id: "carve", title: "Carve", text: "Everything that should stay white is cut away with gouges." },
  { id: "ink", title: "Ink", text: "Ink is rolled thin and even across the raised surface." },
  { id: "pull", title: "Pull", text: "Paper or cloth is pressed on, lifted, signed and numbered." },
];
