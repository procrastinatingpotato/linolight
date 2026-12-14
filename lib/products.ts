import type { MotifId } from "@/components/Motif";

export type ProductType = "print" | "tote" | "cushion" | "cards" | "notebook" | "towel" | "wrap" | "candle";

export type Collection = {
  slug: string;
  name: string;
  line: string;
  story: string;
  motifs: MotifId[];
};

export type Variant = { id: string; name: string; swatch: string };

export type Product = {
  slug: string;
  name: string;
  type: ProductType;
  motif: MotifId;
  collection: string;
  price: number;
  summary: string;
  details: [string, string][];
  /** Limited edition size for prints; batch size for everything else. */
  run: number;
  left: number;
  variants?: Variant[];
};

export const collections: Collection[] = [
  {
    slug: "chai-and-chaos",
    name: "Chai & Chaos",
    line: "Cutting chai and auto-rickshaws from the street corner.",
    story:
      "The noise and warmth of an Indian street, cut down to two inks: a ribbed glass of tea and the three-wheeler that gets everyone home.",
    motifs: ["chai", "rickshaw"],
  },
  {
    slug: "marigold-season",
    name: "Marigold Season",
    line: "Marigolds and lotuses for festivals and weddings.",
    story:
      "Garlands strung across doorways and a lotus opening over still water. Made for Diwali, weddings and every reason to celebrate.",
    motifs: ["marigold", "lotus"],
  },
  {
    slug: "first-rains",
    name: "First Rains",
    line: "Umbrellas and peacocks for the monsoon.",
    story:
      "The first rain after a long summer: a lone umbrella under slanting showers and the feather of the bird that dances when the clouds arrive.",
    motifs: ["umbrella", "peacock"],
  },
];

export const motifNames: Record<MotifId, string> = {
  chai: "Cutting Chai",
  rickshaw: "Auto-Rickshaw",
  marigold: "Marigold",
  lotus: "Lotus Pond",
  umbrella: "Umbrella Weather",
  peacock: "Peacock Feather",
};

export const typeNames: Record<ProductType, string> = {
  print: "Art prints",
  tote: "Tote bags",
  cushion: "Cushion covers",
  cards: "Card sets",
  notebook: "Notebooks",
  towel: "Tea towels",
  wrap: "Gift wrap",
  candle: "Candles",
};

const collectionOf = (motif: MotifId) => collections.find((c) => c.motifs.includes(motif))!.slug;

const bagColours: Variant[] = [
  { id: "natural", name: "Natural", swatch: "#EFE7D3" },
  { id: "indigo", name: "Indigo", swatch: "#1F2A5C" },
];

function print(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-a4-print`,
    name: `${motifNames[motif]} print`,
    type: "print",
    motif,
    collection: collectionOf(motif),
    price: 2200,
    summary:
      "An A4 linocut, pulled by hand on cotton-rag paper, then signed and numbered. When the edition sells out, this block is retired.",
    details: [
      ["Size", "A4, 21 × 29.7 cm"],
      ["Paper", "Handmade cotton-rag, 300 gsm"],
      ["Edition", "30, signed and numbered"],
      ["Framing", "Sent flat, unframed, in a rigid mailer"],
    ],
    run: 30,
    left,
  };
}

function tote(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-tote`,
    name: `${motifNames[motif]} tote`,
    type: "tote",
    motif,
    collection: collectionOf(motif),
    price: 750,
    summary:
      "Heavy cotton canvas, printed one bag at a time with heat-set fabric ink. The ink varies slightly from bag to bag.",
    details: [
      ["Material", "100% cotton canvas, 12 oz"],
      ["Size", "38 × 42 cm, 60 cm handles"],
      ["Print", "Hand-pulled, heat-set fabric ink"],
      ["Care", "Cold wash inside out, no bleach"],
    ],
    run: 50,
    left,
    variants: bagColours,
  };
}

function cushion(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-cushion-cover`,
    name: `${motifNames[motif]} cushion cover`,
    type: "cushion",
    motif,
    collection: collectionOf(motif),
    price: 1100,
    summary: "An all-over repeat carved as one small tile and printed across indigo cotton. Hidden zip, insert not included.",
    details: [
      ["Size", "16 × 16 in (40 × 40 cm)"],
      ["Material", "100% cotton, indigo-dyed"],
      ["Closure", "Hidden zip"],
      ["Care", "Cold wash, dry in shade"],
    ],
    run: 20,
    left,
  };
}

function cards(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-card-set`,
    name: `${motifNames[motif]} card set`,
    type: "cards",
    motif,
    collection: collectionOf(motif),
    price: 650,
    summary: "Five folded cards, blank inside, printed from the block and packed with kraft envelopes.",
    details: [
      ["Contents", "5 cards and 5 envelopes"],
      ["Size", "A6 folded, 10.5 × 14.8 cm"],
      ["Paper", "Off-white card, 300 gsm"],
      ["Inside", "Blank, for your own words"],
    ],
    run: 100,
    left,
  };
}

function notebook(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-notebook`,
    name: `${motifNames[motif]} notebook`,
    type: "notebook",
    motif,
    collection: collectionOf(motif),
    price: 550,
    summary: "A hand-printed cover on 120 plain pages of recycled paper, bound by a local binder.",
    details: [
      ["Size", "A5, 14.8 × 21 cm"],
      ["Pages", "120 plain, recycled paper"],
      ["Cover", "Hand-printed on indigo board"],
      ["Binding", "Thread-sewn, lies flat"],
    ],
    run: 60,
    left,
  };
}

function towel(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-tea-towel`,
    name: `${motifNames[motif]} tea towel`,
    type: "towel",
    motif,
    collection: collectionOf(motif),
    price: 500,
    summary: "A border printed from one small block, repeated by hand across soft cotton, with a hanging loop.",
    details: [
      ["Size", "50 × 70 cm"],
      ["Material", "100% cotton"],
      ["Print", "Hand-pulled border"],
      ["Care", "Machine wash cold"],
    ],
    run: 40,
    left,
  };
}

function wrap(motif: MotifId, left: number): Product {
  return {
    slug: `${motif}-gift-wrap`,
    name: `${motifNames[motif]} gift wrap`,
    type: "wrap",
    motif,
    collection: collectionOf(motif),
    price: 300,
    summary: "Three sheets of hand-printed wrap. Reusable, plastic-free, and nice enough to frame.",
    details: [
      ["Contents", "3 sheets"],
      ["Size", "50 × 70 cm each"],
      ["Paper", "Recycled kraft or handmade"],
      ["Packed", "Rolled in a paper tube"],
    ],
    run: 80,
    left,
  };
}

function candle(motif: MotifId, scent: string, left: number): Product {
  return {
    slug: `${motif}-candle`,
    name: `${motifNames[motif]} candle`,
    type: "candle",
    motif,
    collection: collectionOf(motif),
    price: 950,
    summary:
      "Soy wax poured by hand into a reusable glass jar, wrapped in a label printed from the same carved block as the art print.",
    details: [
      ["Scent", scent],
      ["Wax", "Soy wax, 200 g"],
      ["Burn time", "About 40 hours"],
      ["Wick", "Unbleached cotton"],
      ["Jar", "Reusable glass, 8 × 9 cm"],
    ],
    run: 40,
    left,
  };
}

export const products: Product[] = [
  print("chai", 18),
  print("rickshaw", 22),
  print("marigold", 7),
  print("lotus", 25),
  print("umbrella", 14),
  print("peacock", 29),
  tote("chai", 12),
  tote("umbrella", 31),
  cushion("marigold", 9),
  cushion("peacock", 16),
  cards("umbrella", 64),
  cards("marigold", 41),
  cards("lotus", 77),
  notebook("lotus", 38),
  notebook("rickshaw", 44),
  towel("rickshaw", 21),
  towel("chai", 33),
  wrap("peacock", 52),
  wrap("marigold", 47),
  candle("chai", "Masala chai: cardamom, ginger and black tea", 26),
  candle("marigold", "Marigold and sandalwood", 11),
  candle("umbrella", "First rain: wet earth and vetiver", 34),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const featured = ["chai-tote", "marigold-a4-print", "umbrella-card-set", "marigold-candle"]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p));

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
