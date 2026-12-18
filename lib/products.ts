/** The six carved designs. Products keep this so your own images can be matched to them later. */
export type MotifId = "chai" | "rickshaw" | "marigold" | "lotus" | "umbrella" | "peacock";

export type ProductType =
  // finished pieces
  | "print"
  | "tote"
  | "cushion"
  | "cards"
  | "notebook"
  | "towel"
  | "wrap"
  | "candle"
  | "minicandle"
  | "tealights"
  | "giftbox"
  // linocut supplies
  | "linokit"
  | "gouges"
  | "blocks"
  | "brayer"
  | "ink"
  // candle-making supplies
  | "candlekit"
  | "wax"
  | "wicks"
  | "jars";

/** Maker supplies belong to a craft; finished pieces don't. */
export type Craft = "lino" | "candle";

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
  /** Collection slug for finished pieces; supplies have none. */
  collection?: string;
  craft?: Craft;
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
      "The noise and warmth of an Indian street, cut down to black ink and bare paper: a ribbed glass of tea and the three-wheeler that gets everyone home.",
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
  minicandle: "Mini candles",
  tealights: "Tealight sets",
  giftbox: "Gift boxes",
  linokit: "Linocut kits",
  gouges: "Carving tools",
  blocks: "Lino blocks",
  brayer: "Brayers",
  ink: "Printing inks",
  candlekit: "Candle kits",
  wax: "Candle wax",
  wicks: "Wicks",
  jars: "Candle jars",
};

/** Singular label for one product of each type. */
export const typeLabel: Record<ProductType, string> = {
  print: "Art print",
  tote: "Tote bag",
  cushion: "Cushion cover",
  cards: "Card set",
  notebook: "Notebook",
  towel: "Tea towel",
  wrap: "Gift wrap",
  candle: "Candle",
  minicandle: "Mini candle",
  tealights: "Tealight set",
  giftbox: "Gift box",
  linokit: "Linocut kit",
  gouges: "Carving tool",
  blocks: "Lino blocks",
  brayer: "Brayer",
  ink: "Printing ink",
  candlekit: "Candle kit",
  wax: "Candle wax",
  wicks: "Wicks",
  jars: "Candle jars",
};

export const craftNames: Record<Craft, { name: string; short: string; story: string }> = {
  lino: {
    name: "Linocut supplies",
    short: "Linocut",
    story:
      "The same tools we carve with in the studio, chosen to be easy on beginners' hands. Everything in the starter kit is enough for your first few prints.",
  },
  candle: {
    name: "Candle-making supplies",
    short: "Candles",
    story:
      "The soy wax, wicks and jars we pour our own candles with, packed in amounts that suit a kitchen table rather than a factory.",
  },
};

const supplyTypes: ProductType[] = ["linokit", "gouges", "blocks", "brayer", "ink", "candlekit", "wax", "wicks", "jars"];
/** Product types sold as finished pieces (the Shop filter). */
export const shopTypes = (Object.keys(typeNames) as ProductType[]).filter((t) => !supplyTypes.includes(t));

const collectionOf = (motif: MotifId) => collections.find((c) => c.motifs.includes(motif))!.slug;

const bagColours: Variant[] = [
  { id: "natural", name: "Natural", swatch: "#ECE9E2" },
  { id: "black", name: "Black", swatch: "#141414" },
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
    summary: "An all-over repeat carved as one small tile and printed in white across black cotton. Hidden zip, insert not included.",
    details: [
      ["Size", "16 × 16 in (40 × 40 cm)"],
      ["Material", "100% cotton, black"],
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
      ["Cover", "Printed in white ink on black board"],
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

function miniCandle(motif: MotifId, scent: string, left: number): Product {
  return {
    slug: `${motif}-mini-candle`,
    name: `${motifNames[motif]} mini candle`,
    type: "minicandle",
    motif,
    collection: collectionOf(motif),
    price: 550,
    summary: "A small jar of the same hand-poured soy candle, sized for a desk, a bedside or a first try.",
    details: [
      ["Scent", scent],
      ["Wax", "Soy wax, 100 g"],
      ["Burn time", "About 20 hours"],
      ["Wick", "Unbleached cotton"],
      ["Jar", "Reusable glass, 6.5 × 6 cm"],
    ],
    run: 60,
    left,
  };
}

function tealights(motif: MotifId, scent: string, left: number): Product {
  return {
    slug: `${motif}-tealights`,
    name: `${motifNames[motif]} tealights`,
    type: "tealights",
    motif,
    collection: collectionOf(motif),
    price: 450,
    summary: "Twelve soy tealights in a box printed from the block. Made for diyas, dinner tables and Diwali windows.",
    details: [
      ["Contents", "12 tealights"],
      ["Scent", scent],
      ["Burn time", "About 4 hours each"],
      ["Box", "Hand-printed card, reusable"],
    ],
    run: 50,
    left,
  };
}

function giftBox(motif: MotifId, name: string, left: number): Product {
  return {
    slug: `${motif}-gift-box`,
    name,
    type: "giftbox",
    motif,
    collection: collectionOf(motif),
    price: 1850,
    summary:
      "A 200 g candle and a set of five cards from the same block, packed in a kraft box tied with a black ribbon. Ready to give.",
    details: [
      ["Contents", "1 candle (200 g) and 5 cards with envelopes"],
      ["Box", "Kraft card with a printed lid"],
      ["Message", "Add a note at checkout and we'll write it by hand"],
    ],
    run: 30,
    left,
  };
}

type Supply = Omit<Product, "collection" | "run"> & { craft: Craft };
const supply = (s: Supply): Product => ({ ...s, run: 0 });

const inkColours: Variant[] = [
  { id: "black", name: "Carbon black", swatch: "#141414" },
  { id: "grey", name: "Warm grey", swatch: "#6B6B6B" },
  { id: "white", name: "Opaque white", swatch: "#FBFAF7" },
];

const supplies: Product[] = [
  supply({
    slug: "linocut-starter-kit",
    name: "Linocut starter kit",
    type: "linokit",
    craft: "lino",
    motif: "marigold",
    price: 1450,
    summary:
      "Everything for your first prints: soft-cut lino, a five-blade gouge set, a brayer, ink and two of our designs ready to trace.",
    details: [
      ["Contents", "2 A6 lino blocks, gouge handle and 5 blades, 10 cm brayer, 75 ml ink, baren, 2 designs"],
      ["Designs", "Marigold and Cutting Chai, printed for tracing"],
      ["Guide", "Step-by-step booklet, from tracing to pulling a print"],
      ["Good for", "Complete beginners, age 12 and up with supervision"],
    ],
    left: 24,
  }),
  supply({
    slug: "gouge-set",
    name: "Gouge set, 5 blades",
    type: "gouges",
    craft: "lino",
    motif: "chai",
    price: 650,
    summary: "A wooden handle with five interchangeable blades: two V-gouges for lines, two U-gouges for clearing and a knife.",
    details: [
      ["Contents", "1 handle, 5 blades in a pouch"],
      ["Blades", "V1, V3, U1, U5 and a knife"],
      ["Handle", "Sheesham wood, 12 cm"],
      ["Care", "Keep dry and store blades in the pouch"],
    ],
    left: 40,
  }),
  supply({
    slug: "soft-cut-lino-blocks",
    name: "Soft-cut lino blocks, pack of 4",
    type: "blocks",
    craft: "lino",
    motif: "chai",
    price: 480,
    summary: "Grey soft-cut lino that carves like butter, especially after a few minutes in the sun. Good for detail.",
    details: [
      ["Contents", "4 blocks"],
      ["Size", "A5, 14.8 × 21 cm"],
      ["Thickness", "3 mm"],
      ["Tip", "Warm the block slightly for easier carving"],
    ],
    left: 55,
  }),
  supply({
    slug: "rubber-brayer",
    name: "Rubber brayer, 10 cm",
    type: "brayer",
    craft: "lino",
    motif: "chai",
    price: 420,
    summary: "A soft rubber roller for spreading ink thin and even across the block. Washes clean with water.",
    details: [
      ["Roller", "Soft rubber, 10 cm wide"],
      ["Frame", "Steel, with a wooden handle"],
      ["Clean-up", "Water and a cloth for water-based ink"],
    ],
    left: 31,
  }),
  supply({
    slug: "block-printing-ink",
    name: "Block printing ink, 75 ml",
    type: "ink",
    craft: "lino",
    motif: "chai",
    price: 350,
    summary: "Water-based ink in black, grey or white. Dries in an hour and cleans up with water.",
    details: [
      ["Volume", "75 ml tube"],
      ["Base", "Water-based, non-toxic"],
      ["Paper or cloth", "For paper; mix with fabric medium for cloth"],
      ["Drying", "Touch-dry in about an hour"],
    ],
    left: 60,
    variants: inkColours,
  }),
  supply({
    slug: "candle-making-starter-kit",
    name: "Candle-making starter kit",
    type: "candlekit",
    craft: "candle",
    motif: "lotus",
    price: 1650,
    summary:
      "Pour four candles at home: soy wax, cotton wicks, reusable jars with our linocut labels, and a guide to your first pour.",
    details: [
      ["Contents", "500 g soy wax, 6 wicks, 4 glass jars, labels, centring bars, guide"],
      ["Makes", "4 candles of about 120 g"],
      ["Scent", "Unscented; fragrance oils are coming soon"],
      ["You'll need", "A pan for a water bath and a heat-proof jug"],
    ],
    left: 18,
  }),
  supply({
    slug: "soy-wax-flakes",
    name: "Soy wax flakes, 1 kg",
    type: "wax",
    craft: "candle",
    motif: "lotus",
    price: 520,
    summary: "Container-grade soy wax that sets smooth and creamy in jars. Melts gently in a water bath.",
    details: [
      ["Weight", "1 kg"],
      ["Type", "Container soy wax"],
      ["Melt point", "About 50 °C"],
      ["Makes", "About five 200 g candles"],
    ],
    left: 45,
  }),
  supply({
    slug: "cotton-wicks",
    name: "Cotton wicks, pack of 50",
    type: "wicks",
    craft: "candle",
    motif: "lotus",
    price: 250,
    summary: "Pre-waxed cotton wicks with metal tabs, sized for jars 6 to 8 cm across.",
    details: [
      ["Contents", "50 wicks"],
      ["Length", "15 cm"],
      ["Suits", "Jars 6 to 8 cm across"],
      ["Tabs", "Metal, pre-fixed"],
    ],
    left: 80,
  }),
  supply({
    slug: "candle-jars",
    name: "Glass jars with labels, set of 6",
    type: "jars",
    craft: "candle",
    motif: "peacock",
    price: 690,
    summary: "Six heavy glass jars with linocut labels from our blocks, so your homemade candles look the part.",
    details: [
      ["Contents", "6 jars and 6 printed labels"],
      ["Size", "8 × 9 cm, holds about 200 g of wax"],
      ["Labels", "Assorted designs, hand-printed"],
    ],
    left: 28,
  }),
];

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
  miniCandle("chai", "Masala chai: cardamom, ginger and black tea", 42),
  miniCandle("marigold", "Marigold and sandalwood", 37),
  miniCandle("umbrella", "First rain: wet earth and vetiver", 51),
  tealights("lotus", "Lotus and jasmine", 29),
  tealights("peacock", "Unscented", 44),
  giftBox("marigold", "Marigold Diwali gift box", 12),
  giftBox("umbrella", "First Rains gift box", 19),
  ...supplies,
];

/** Finished pieces only (what the Shop page lists). */
export const shopProducts = products.filter((p) => !p.craft);
export const suppliesFor = (craft: Craft) => products.filter((p) => p.craft === craft);
/** Finished candle range: jars, minis, tealights and gift boxes. */
export const candleRange = products.filter((p) => ["candle", "minicandle", "tealights", "giftbox"].includes(p.type));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const featured = ["chai-tote", "marigold-a4-print", "umbrella-card-set", "marigold-candle"]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p));

/** Stock line shown on cards and product pages. */
export const stockLine = (p: Product) =>
  p.craft ? `${p.left} in stock` : `${p.type === "print" ? "Edition" : "Batch"} of ${p.run} · ${p.left} left`;

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
