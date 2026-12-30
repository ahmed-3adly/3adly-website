/** Two drawings of the same network: across for wide screens, down for phones. */

interface Station {
  x: number;
  y: number;
  width: number;
  height: number;
  label: { x: number; y: number; align?: "end" };
}

interface MapLayout {
  id: "wide" | "tall";
  width: number;
  height: number;
  zones: { x: number; y: number; width: number; height: number; label: { x: number; y: number } }[];
  stations: Record<string, Station>;
  /** One path for each line of a reconciliation, in the order of its `lines`. */
  routes: Record<string, string[]>;
  tags: Record<string, { x: number; y: number }>;
}

const DOT = 16;
const PAIR = 26;

export const MAP_LAYOUTS: MapLayout[] = [
  {
    id: "wide", width: 1180, height: 500,
    zones: [
      { x: 0, y: 0, width: 292, height: 500, label: { x: 20, y: 28 } },
      { x: 296, y: 0, width: 296, height: 500, label: { x: 316, y: 28 } },
      { x: 596, y: 0, width: 324, height: 500, label: { x: 616, y: 28 } },
      { x: 924, y: 0, width: 256, height: 500, label: { x: 944, y: 28 } },
    ],
    stations: {
      orders: { x: 32, y: 141, width: DOT, height: DOT, label: { x: 20, y: 72 } },
      till: { x: 32, y: 243, width: DOT, height: DOT, label: { x: 20, y: 177 } },
      app: { x: 32, y: 346, width: DOT, height: DOT, label: { x: 20, y: 277 } },
      invoices: { x: 32, y: 448, width: DOT, height: DOT, label: { x: 20, y: 382 } },
      cards: { x: 390, y: 145, width: DOT, height: PAIR, label: { x: 378, y: 72 } },
      wallet: { x: 390, y: 346, width: DOT, height: DOT, label: { x: 378, y: 277 } },
      operating: { x: 730, y: 145, width: DOT, height: PAIR, label: { x: 718, y: 72 } },
      collections: { x: 730, y: 350, width: DOT, height: PAIR, label: { x: 718, y: 277 } },
      euro: { x: 730, y: 448, width: DOT, height: DOT, label: { x: 718, y: 388 } },
      ledger: { x: 1090, y: 293, width: 14, height: 330, label: { x: 1156, y: 72, align: "end" } },
    },
    routes: {
      "orders-cards": ["M32 141H390"],
      "till-cards": ["M32 243H240C305 243 305 149 370 149H390"],
      "cards-operating": ["M390 141H730", "M390 149H730"],
      "app-wallet": ["M32 346H390"],
      "wallet-collections": ["M390 346H730"],
      "invoices-collections": ["M32 448H500C566 448 566 354 632 354H730"],
      "invoices-euro": ["M32 448H730"],
      "operating-ledger": ["M730 141H1090", "M730 149H1090"],
      "collections-ledger": ["M730 346H1090", "M730 354H1090"],
      "euro-ledger": ["M730 448H1090"],
    },
    tags: {
      "orders-cards": { x: 210, y: 141 }, "till-cards": { x: 210, y: 243 }, "cards-operating": { x: 562, y: 145 },
      "app-wallet": { x: 210, y: 346 }, "wallet-collections": { x: 520, y: 346 }, "invoices-collections": { x: 566, y: 401 },
      "invoices-euro": { x: 640, y: 448 }, "operating-ledger": { x: 970, y: 145 }, "collections-ledger": { x: 970, y: 350 }, "euro-ledger": { x: 970, y: 448 },
    },
  },
  {
    id: "tall", width: 340, height: 650,
    zones: [
      { x: 0, y: 0, width: 340, height: 168, label: { x: 10, y: 18 } },
      { x: 0, y: 171, width: 340, height: 146, label: { x: 78, y: 187 } },
      { x: 0, y: 320, width: 340, height: 208, label: { x: 44, y: 338 } },
      { x: 0, y: 531, width: 340, height: 119, label: { x: 10, y: 640 } },
    ],
    stations: {
      orders: { x: 22, y: 82, width: 14, height: 14, label: { x: 8, y: 34 } },
      till: { x: 120, y: 82, width: 14, height: 14, label: { x: 108, y: 34 } },
      app: { x: 194, y: 82, width: 14, height: 14, label: { x: 180, y: 34 } },
      invoices: { x: 314, y: 82, width: 14, height: 14, label: { x: 330, y: 34, align: "end" } },
      cards: { x: 26, y: 246, width: 22, height: 14, label: { x: 50, y: 230 } },
      wallet: { x: 194, y: 246, width: 14, height: 14, label: { x: 210, y: 230 } },
      operating: { x: 26, y: 412, width: 22, height: 14, label: { x: 50, y: 396 } },
      collections: { x: 198, y: 452, width: 22, height: 14, label: { x: 176, y: 436, align: "end" } },
      euro: { x: 314, y: 482, width: 14, height: 14, label: { x: 298, y: 466, align: "end" } },
      ledger: { x: 170, y: 584, width: 316, height: 12, label: { x: 330, y: 600, align: "end" } },
    },
    routes: {
      "orders-cards": ["M22 82V246"],
      "till-cards": ["M120 82V118C120 175 30 165 30 228V246"],
      "cards-operating": ["M22 246V412", "M30 246V412"],
      "app-wallet": ["M194 82V246"],
      "wallet-collections": ["M194 246V452"],
      "invoices-collections": ["M314 82V250C314 330 202 324 202 404V452"],
      "invoices-euro": ["M314 82V482"],
      "operating-ledger": ["M22 412V584", "M30 412V584"],
      "collections-ledger": ["M194 452V584", "M202 452V584"],
      "euro-ledger": ["M314 482V584"],
    },
    tags: {
      "orders-cards": { x: 22, y: 142 }, "till-cards": { x: 106, y: 150 }, "cards-operating": { x: 26, y: 292 },
      "app-wallet": { x: 194, y: 142 }, "wallet-collections": { x: 194, y: 292 }, "invoices-collections": { x: 258, y: 327 },
      "invoices-euro": { x: 314, y: 372 }, "operating-ledger": { x: 26, y: 500 }, "collections-ledger": { x: 198, y: 522 }, "euro-ledger": { x: 314, y: 544 },
    },
  },
];
