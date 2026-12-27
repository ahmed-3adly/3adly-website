export type Lang = "en" | "ar";
export type ArtName = "tomato" | "cucumber" | "banana" | "bread" | "milk" | "eggs" | "dates" | "coffee";

export interface Product {
  id: string;
  art: ArtName;
  name: Record<Lang, string>;
  size: Record<Lang, string>;
  /** Kuwaiti dinar has 1,000 fils, so prices are stored as whole fils. */
  fils: number;
  isLowStock?: boolean;
  swapId?: string;
}

export type Basket = Record<string, number>;

export const FILS_PER_DINAR = 1000;
export const DELIVERY_FILS = 500;

export const PRODUCTS: Product[] = [
  { id: "tomato", art: "tomato", name: { en: "Tomatoes", ar: "طماطم" }, size: { en: "500 g", ar: "500 غ" }, fils: 450 },
  { id: "milk", art: "milk", name: { en: "Fresh milk", ar: "حليب طازج" }, size: { en: "1 L", ar: "1 لتر" }, fils: 480 },
  { id: "eggs", art: "eggs", name: { en: "White eggs", ar: "بيض أبيض" }, size: { en: "15 pcs", ar: "15 حبة" }, fils: 890, isLowStock: true, swapId: "eggs-brown" },
  { id: "bread", art: "bread", name: { en: "Toast bread", ar: "خبز توست" }, size: { en: "600 g", ar: "600 غ" }, fils: 350 },
  { id: "banana", art: "banana", name: { en: "Bananas", ar: "موز" }, size: { en: "1 kg", ar: "1 كغ" }, fils: 520 },
  { id: "dates", art: "dates", name: { en: "Dates", ar: "تمر" }, size: { en: "500 g", ar: "500 غ" }, fils: 1250 },
  { id: "cucumber", art: "cucumber", name: { en: "Cucumbers", ar: "خيار" }, size: { en: "500 g", ar: "500 غ" }, fils: 390 },
  { id: "coffee", art: "coffee", name: { en: "Arabic coffee", ar: "قهوة عربية" }, size: { en: "250 g", ar: "250 غ" }, fils: 1750 },
  { id: "eggs-brown", art: "eggs", name: { en: "Brown eggs", ar: "بيض بني" }, size: { en: "15 pcs", ar: "15 حبة" }, fils: 950 },
];

export const USUAL_BASKET: Basket = { tomato: 2, milk: 2, eggs: 1, bread: 1, dates: 1 };

export function getProduct(id: string): Product {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error(`Unknown Grosy product: ${id}`);
  return product;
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

export function searchProducts(query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return PRODUCTS;
  return PRODUCTS.filter((product) => Object.values(product.name).some((name) => name.toLowerCase().includes(needle)));
}
