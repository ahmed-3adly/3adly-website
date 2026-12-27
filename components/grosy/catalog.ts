export type Lang = "en" | "ar";
export type DepartmentId = "fresh" | "dairy" | "hot-drinks" | "cold-drinks" | "pantry" | "snacks";
export type ShelfId =
  | "fruit" | "vegetables" | "bread-eggs"
  | "milk" | "cheese" | "butter"
  | "coffee" | "tea"
  | "soft-drinks" | "water"
  | "breakfast" | "pasta-rice" | "sauces"
  | "chips" | "chocolate";
type Bilingual = Record<Lang, string>;

export interface Product {
  /** Also the photo's file name in public/work/grosy/products. */
  id: string;
  name: Bilingual;
  /** Shorter label for the onboarding tiles. */
  short?: Bilingual;
  brand?: string;
  size: Bilingual;
  department: DepartmentId;
  shelf: ShelfId;
  /** Kuwaiti dinar has 1,000 fils, so prices are stored as whole fils. */
  fils: number;
  wasFils?: number;
  isLowStock?: boolean;
  isOut?: boolean;
  swapId?: string;
}

export type Basket = Record<string, number>;

export const FILS_PER_DINAR = 1000;
export const DELIVERY_FILS = 500;

interface Department { id: DepartmentId; name: Bilingual; shelves: { id: ShelfId; name: Bilingual }[] }

export const DEPARTMENTS: Department[] = [
  { id: "fresh", name: { en: "Fresh", ar: "الطازج" }, shelves: [{ id: "fruit", name: { en: "Fruit", ar: "فواكه" } }, { id: "vegetables", name: { en: "Vegetables", ar: "خضار" } }, { id: "bread-eggs", name: { en: "Bread and eggs", ar: "خبز وبيض" } }] },
  { id: "dairy", name: { en: "Dairy", ar: "الألبان" }, shelves: [{ id: "milk", name: { en: "Milk and laban", ar: "حليب ولبن" } }, { id: "cheese", name: { en: "Cheese", ar: "أجبان" } }, { id: "butter", name: { en: "Butter", ar: "زبدة" } }] },
  { id: "hot-drinks", name: { en: "Hot drinks", ar: "مشروبات ساخنة" }, shelves: [{ id: "coffee", name: { en: "Coffee", ar: "قهوة" } }, { id: "tea", name: { en: "Tea", ar: "شاي" } }] },
  { id: "cold-drinks", name: { en: "Cold drinks", ar: "مشروبات باردة" }, shelves: [{ id: "soft-drinks", name: { en: "Soft drinks", ar: "مشروبات غازية" } }, { id: "water", name: { en: "Water", ar: "مياه" } }] },
  { id: "pantry", name: { en: "Pantry", ar: "المؤونة" }, shelves: [{ id: "breakfast", name: { en: "Breakfast", ar: "الفطور" } }, { id: "pasta-rice", name: { en: "Pasta and rice", ar: "معكرونة وأرز" } }, { id: "sauces", name: { en: "Sauces", ar: "صلصات" } }] },
  { id: "snacks", name: { en: "Snacks", ar: "سناكات" }, shelves: [{ id: "chips", name: { en: "Chips", ar: "شيبس" } }, { id: "chocolate", name: { en: "Chocolate and biscuits", ar: "شوكولاتة وبسكويت" } }] },
];

const KG = { en: "1 kg", ar: "1 كغ" };
const HALF_KG = { en: "500 g", ar: "500 غ" };
const CAN = { en: "330 ml", ar: "330 مل" };

/** Ordered by sample popularity, which is what "Most popular" shows. Names, sizes and prices are sample data. */
export const PRODUCTS: Product[] = [
  { id: "nescafe-classic", brand: "Nescafé", name: { en: "Nescafé Classic", ar: "نسكافيه كلاسيك" }, size: { en: "190 g", ar: "190 غ" }, department: "hot-drinks", shelf: "coffee", fils: 2350, wasFils: 2750, isLowStock: true, swapId: "nescafe-red" },
  { id: "banana", name: { en: "Bananas", ar: "موز" }, size: KG, department: "fresh", shelf: "fruit", fils: 520 },
  { id: "almarai-laban", brand: "Almarai", name: { en: "Almarai fresh laban", ar: "لبن المراعي الطازج" }, short: { en: "Laban", ar: "لبن" }, size: { en: "1 L", ar: "1 لتر" }, department: "dairy", shelf: "milk", fils: 480 },
  { id: "nutella", brand: "Nutella", name: { en: "Nutella hazelnut spread", ar: "نوتيلا كريمة البندق" }, short: { en: "Nutella", ar: "نوتيلا" }, size: { en: "350 g", ar: "350 غ" }, department: "pantry", shelf: "breakfast", fils: 1390, wasFils: 1750 },
  { id: "tomato", name: { en: "Tomatoes", ar: "طماطم" }, size: HALF_KG, department: "fresh", shelf: "vegetables", fils: 450 },
  { id: "coke", brand: "Coca-Cola", name: { en: "Coca-Cola bottle", ar: "كوكاكولا زجاجة" }, short: { en: "Coca-Cola", ar: "كوكاكولا" }, size: { en: "1 L", ar: "1 لتر" }, department: "cold-drinks", shelf: "soft-drinks", fils: 375, wasFils: 500 },
  { id: "kiri", brand: "Kiri", name: { en: "Kiri cream cheese", ar: "جبنة كيري" }, size: { en: "108 g", ar: "108 غ" }, department: "dairy", shelf: "cheese", fils: 690 },
  { id: "lipton", brand: "Lipton", name: { en: "Lipton Yellow Label", ar: "ليبتون العلامة الصفراء" }, short: { en: "Lipton tea", ar: "شاي ليبتون" }, size: { en: "120 bags", ar: "120 كيسًا" }, department: "hot-drinks", shelf: "tea", fils: 1650 },
  { id: "bread", name: { en: "Brown bread", ar: "خبز أسمر" }, size: { en: "600 g", ar: "600 غ" }, department: "fresh", shelf: "bread-eggs", fils: 350 },
  { id: "eggs", name: { en: "Free range eggs", ar: "بيض طازج" }, size: { en: "6 pcs", ar: "6 حبات" }, department: "fresh", shelf: "bread-eggs", fils: 590 },
  { id: "pepsi", brand: "Pepsi", name: { en: "Pepsi can", ar: "بيبسي علبة" }, size: CAN, department: "cold-drinks", shelf: "soft-drinks", fils: 150 },
  { id: "puck", brand: "Puck", name: { en: "Puck cream cheese", ar: "جبنة بوك الكريمية" }, short: { en: "Puck", ar: "بوك" }, size: { en: "240 g", ar: "240 غ" }, department: "dairy", shelf: "cheese", fils: 990 },
  { id: "strawberry", name: { en: "Strawberries", ar: "فراولة" }, size: { en: "250 g", ar: "250 غ" }, department: "fresh", shelf: "fruit", fils: 850 },
  { id: "kelloggs", brand: "Kellogg's", name: { en: "Kellogg's Corn Flakes", ar: "كورن فليكس كيلوقز" }, short: { en: "Corn Flakes", ar: "كورن فليكس" }, size: { en: "750 g", ar: "750 غ" }, department: "pantry", shelf: "breakfast", fils: 1590, wasFils: 1990 },
  { id: "indomie", brand: "Indomie", name: { en: "Indomie chicken noodles", ar: "إندومي بالدجاج" }, short: { en: "Indomie", ar: "إندومي" }, size: { en: "70 g", ar: "70 غ" }, department: "pantry", shelf: "pasta-rice", fils: 120 },
  { id: "doritos-nacho", brand: "Doritos", name: { en: "Doritos Nacho Cheese", ar: "دوريتوس ناتشو" }, size: { en: "180 g", ar: "180 غ" }, department: "snacks", shelf: "chips", fils: 650, wasFils: 790 },
  { id: "nescafe-gold", brand: "Nescafé", name: { en: "Nescafé Gold", ar: "نسكافيه جولد" }, size: { en: "200 g", ar: "200 غ" }, department: "hot-drinks", shelf: "coffee", fils: 3950 },
  { id: "kitkat", brand: "KitKat", name: { en: "KitKat", ar: "كيت كات" }, size: { en: "41.5 g", ar: "41.5 غ" }, department: "snacks", shelf: "chocolate", fils: 200 },
  { id: "orange", name: { en: "Oranges", ar: "برتقال" }, size: KG, department: "fresh", shelf: "fruit", fils: 590, wasFils: 690 },
  { id: "kdd-milk", brand: "KDD", name: { en: "KDD lactose free milk", ar: "حليب كي دي دي خالي اللاكتوز" }, size: { en: "250 ml", ar: "250 مل" }, department: "dairy", shelf: "milk", fils: 190 },
  { id: "lurpak", brand: "Lurpak", name: { en: "Lurpak spreadable butter", ar: "زبدة لورباك القابلة للدهن" }, size: { en: "250 g", ar: "250 غ" }, department: "dairy", shelf: "butter", fils: 1450, isOut: true, swapId: "president" },
  { id: "fanta", brand: "Fanta", name: { en: "Fanta Orange", ar: "فانتا برتقال" }, size: CAN, department: "cold-drinks", shelf: "soft-drinks", fils: 150 },
  { id: "evian", brand: "Evian", name: { en: "Evian water", ar: "مياه إيفيان" }, size: { en: "500 ml", ar: "500 مل" }, department: "cold-drinks", shelf: "water", fils: 350 },
  { id: "kiri-jar", brand: "Kiri", name: { en: "Kiri Al Jarra spread", ar: "كيري الجرة" }, size: { en: "230 g", ar: "230 غ" }, department: "dairy", shelf: "cheese", fils: 890, wasFils: 990 },
  { id: "lavache", brand: "La Vache Qui Rit", name: { en: "La Vache Qui Rit", ar: "البقرة الضاحكة" }, size: { en: "12 pcs", ar: "12 قطعة" }, department: "dairy", shelf: "cheese", fils: 750 },
  { id: "tilda", brand: "Tilda", name: { en: "Tilda basmati rice", ar: "أرز تيلدا بسمتي" }, size: { en: "250 g", ar: "250 غ" }, department: "pantry", shelf: "pasta-rice", fils: 950 },
  { id: "avocado", name: { en: "Avocado", ar: "أفوكادو" }, size: { en: "2 pcs", ar: "حبتان" }, department: "fresh", shelf: "fruit", fils: 790 },
  { id: "nescafe-red", brand: "Nescafé", name: { en: "Nescafé Classic", ar: "نسكافيه كلاسيك" }, size: { en: "90 g", ar: "90 غ" }, department: "hot-drinks", shelf: "coffee", fils: 1290 },
  { id: "heinz", brand: "Heinz", name: { en: "Heinz Tomato Ketchup", ar: "كاتشب هاينز" }, size: { en: "460 g", ar: "460 غ" }, department: "pantry", shelf: "sauces", fils: 890, wasFils: 1090 },
  { id: "president", brand: "Président", name: { en: "Président butter", ar: "زبدة بريزيدون" }, size: { en: "200 g", ar: "200 غ" }, department: "dairy", shelf: "butter", fils: 1190 },
  { id: "oreo", brand: "Oreo", name: { en: "Oreo Original", ar: "أوريو الأصلي" }, size: { en: "66 g", ar: "66 غ" }, department: "snacks", shelf: "chocolate", fils: 175 },
  { id: "apple", name: { en: "Red apples", ar: "تفاح أحمر" }, size: KG, department: "fresh", shelf: "fruit", fils: 690 },
  { id: "7up", brand: "7UP", name: { en: "7UP Zero Sugar", ar: "سفن أب بدون سكر" }, size: CAN, department: "cold-drinks", shelf: "soft-drinks", fils: 150 },
  { id: "twinings", brand: "Twinings", name: { en: "Twinings Camomile", ar: "بابونج توينينغز" }, size: { en: "10 bags", ar: "10 أكياس" }, department: "hot-drinks", shelf: "tea", fils: 790 },
  { id: "barilla-farfalle", brand: "Barilla", name: { en: "Barilla mini farfalle", ar: "باريلا فارفالي صغيرة" }, size: { en: "454 g", ar: "454 غ" }, department: "pantry", shelf: "pasta-rice", fils: 850 },
  { id: "kdd-chocolate", brand: "KDD", name: { en: "KDD chocolate milk", ar: "حليب كي دي دي بالشوكولاتة" }, size: { en: "250 ml", ar: "250 مل" }, department: "dairy", shelf: "milk", fils: 170 },
  { id: "carrot", name: { en: "Carrots", ar: "جزر" }, size: HALF_KG, department: "fresh", shelf: "vegetables", fils: 350 },
  { id: "quaker", brand: "Quaker", name: { en: "Quaker Oats", ar: "شوفان كويكر" }, size: { en: "550 g", ar: "550 غ" }, department: "pantry", shelf: "breakfast", fils: 1250 },
  { id: "galaxy", brand: "Galaxy", name: { en: "Galaxy Smooth Milk", ar: "جالاكسي بالحليب" }, size: { en: "56 g", ar: "56 غ" }, department: "snacks", shelf: "chocolate", fils: 390 },
  { id: "volvic", brand: "Volvic", name: { en: "Volvic water", ar: "مياه فولفيك" }, size: { en: "330 ml", ar: "330 مل" }, department: "cold-drinks", shelf: "water", fils: 290 },
  { id: "barilla-sauce", brand: "Barilla", name: { en: "Barilla basil sauce", ar: "صلصة باريلا بالريحان" }, size: { en: "400 g", ar: "400 غ" }, department: "pantry", shelf: "sauces", fils: 1150 },
  { id: "almarai-cream", brand: "Almarai", name: { en: "Almarai whipping cream", ar: "كريمة خفق المراعي" }, size: { en: "500 ml", ar: "500 مل" }, department: "dairy", shelf: "milk", fils: 1090 },
  { id: "lemon", name: { en: "Lemons", ar: "ليمون" }, size: HALF_KG, department: "fresh", shelf: "fruit", fils: 390 },
  { id: "coke-can", brand: "Coca-Cola", name: { en: "Coca-Cola can", ar: "كوكاكولا علبة" }, size: CAN, department: "cold-drinks", shelf: "soft-drinks", fils: 150 },
  { id: "tabasco", brand: "Tabasco", name: { en: "Tabasco sauce", ar: "صلصة تاباسكو" }, size: { en: "148 ml", ar: "148 مل" }, department: "pantry", shelf: "sauces", fils: 1350 },
];

export const USUAL_BASKET: Basket = { "almarai-laban": 2, "nescafe-classic": 1, banana: 1, bread: 1, nutella: 1 };

export function getProduct(id: string): Product {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error(`Unknown Grosy product: ${id}`);
  return product;
}

export function getDiscount({ fils, wasFils }: Product): number {
  return wasFils === undefined ? 0 : Math.round((1 - fils / wasFils) * 100);
}

export const MAX_DISCOUNT = Math.max(...PRODUCTS.map(getDiscount));

export const BRANDS = [...new Set(PRODUCTS.flatMap(({ brand }) => brand ?? []))]
  .sort((a, b) => a.localeCompare(b, "en"))
  .map((name) => {
    const products = PRODUCTS.filter(({ brand }) => brand === name);
    return { name, letter: /^[A-Z]/.test(name) ? name[0] : "#", count: products.length };
  });

const RELATED_COUNT = 6;

/** Same shelf first, then the rest of the department. */
export function getRelated(product: Product): Product[] {
  const others = PRODUCTS.filter(({ id, department }) => department === product.department && id !== product.id && id !== product.swapId);
  const isSameShelf = ({ shelf }: Product) => shelf === product.shelf;
  return [...others.filter(isSameShelf), ...others.filter((item) => !isSameShelf(item))].slice(0, RELATED_COUNT);
}

const UNITS = { g: { unit: "kg", perUnit: 1000 }, kg: { unit: "kg", perUnit: 1 }, ml: { unit: "litre", perUnit: 1000 }, L: { unit: "litre", perUnit: 1 } } as const;

/** Null when the size is a count (6 pcs, 10 bags) or the product is already sold as one whole unit. */
export function getUnitPrice({ size, fils }: Product) {
  const [amount, measure] = size.en.split(" ");
  const match = UNITS[measure as keyof typeof UNITS];
  if (!match || Number(amount) === match.perUnit) return null;
  return { unit: match.unit, fils: Math.round((fils / Number(amount)) * match.perUnit) };
}

export function getLines(basket: Basket) {
  return PRODUCTS.filter((product) => basket[product.id] > 0).map((product) => ({
    product,
    quantity: basket[product.id],
  }));
}

export function countItems(basket: Basket): number {
  return Object.values(basket).reduce((sum, quantity) => sum + quantity, 0);
}

export function getSubtotal(basket: Basket): number {
  return getLines(basket).reduce((sum, line) => sum + line.product.fils * line.quantity, 0);
}

export function toDinar(fils: number): string {
  return (fils / FILS_PER_DINAR).toFixed(3);
}

/** Ignores accents and the common Arabic letter variants, so "nescafe" and "نسكافية" both work. */
function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0655]/g, "").replace(/ة/g, "ه").replace(/ى/g, "ي");
}

export function searchProducts(query: string): Product[] {
  const needle = normalize(query.trim());
  if (!needle) return PRODUCTS;
  return PRODUCTS.filter(({ name, brand = "" }) => [...Object.values(name), brand].some((text) => normalize(text).includes(needle)));
}
