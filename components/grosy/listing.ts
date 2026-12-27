import { type DepartmentId, getDiscount, type Product, PRODUCTS, type ShelfId } from "./catalog";

export type Scope = "all" | "offers" | "favourites";
export type SortKey = "popular" | "low" | "high" | "discount";

export interface Filters {
  brands: string[];
  isInStockOnly: boolean;
  maxFils: number | null;
}

export const NO_FILTERS: Filters = { brands: [], isInStockOnly: false, maxFils: null };
export const PRICE_CAPS = [500, 1000, 2000];

interface Query {
  scope: Scope;
  department: DepartmentId | "all";
  shelf: ShelfId | "all";
}

export function countFilters({ brands, isInStockOnly, maxFils }: Filters): number {
  return brands.length + Number(isInStockOnly) + Number(maxFils !== null);
}

export function getScoped({ scope, department, shelf }: Query, favourites: string[]): Product[] {
  return PRODUCTS.filter((product) =>
    (scope !== "offers" || getDiscount(product) > 0)
    && (scope !== "favourites" || favourites.includes(product.id))
    && (department === "all" || product.department === department)
    && (shelf === "all" || product.shelf === shelf));
}

export function applyFilters(products: Product[], filters: Filters): Product[] {
  return products.filter((product) =>
    (filters.brands.length === 0 || (product.brand !== undefined && filters.brands.includes(product.brand)))
    && (!filters.isInStockOnly || !product.isOut)
    && (filters.maxFils === null || product.fils <= filters.maxFils));
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  if (sort === "popular") return products;
  const compare = {
    low: (a: Product, b: Product) => a.fils - b.fils,
    high: (a: Product, b: Product) => b.fils - a.fils,
    discount: (a: Product, b: Product) => getDiscount(b) - getDiscount(a),
  }[sort];
  return [...products].sort(compare);
}
