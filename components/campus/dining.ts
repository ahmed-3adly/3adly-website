import { at } from "./format";

export interface OptionGroup {
  name: string;
  /** How many a person can pick. One means they must pick one. */
  most: number;
  choices: { name: string; price?: number }[];
}

export interface Dish {
  id: string;
  kitchenId: string;
  section: string;
  name: string;
  about: string;
  price: number;
  calories: number;
  /** Things some people cannot eat. */
  contains: string[];
  isSoldOut?: boolean;
  photo?: string;
  options: OptionGroup[];
}

export interface Kitchen {
  id: string;
  name: string;
  about: string;
  /** Minutes from order to ready. */
  wait: number;
  /** Closing time, in minutes. */
  until: number;
  photo?: string;
}

const SIZE: OptionGroup = { name: "Size", most: 1, choices: [{ name: "Small" }, { name: "Medium", price: 15 }, { name: "Large", price: 30 }] };
const HEAT: OptionGroup = { name: "Chili", most: 1, choices: [{ name: "None" }, { name: "A little" }, { name: "Hot" }] };
const TOPS: OptionGroup = { name: "On top", most: 2, choices: [{ name: "Fried onion" }, { name: "Chickpeas" }, { name: "Garlic vinegar" }, { name: "Liver", price: 25 }] };
const SIDES: OptionGroup = { name: "Sides", most: 2, choices: [{ name: "Rice" }, { name: "Fries" }, { name: "Salad" }, { name: "Tahini", price: 5 }] };
const BREAD: OptionGroup = { name: "Bread", most: 1, choices: [{ name: "Baladi" }, { name: "Shami" }, { name: "Fino" }] };
const MILK: OptionGroup = { name: "Milk", most: 1, choices: [{ name: "Full fat" }, { name: "Skimmed" }, { name: "Oat", price: 15 }] };

export const KITCHENS: Kitchen[] = [
  { id: "koshary", photo: "/work/campus/photos/kitchen-koshary.webp", name: "Koshary Corner", about: "Egyptian, vegetarian", wait: 8, until: at(18) },
  { id: "grill", photo: "/work/campus/photos/kitchen-grill.webp", name: "Hall Grill", about: "Grill and sandwiches", wait: 14, until: at(20) },
  { id: "cup", photo: "/work/campus/photos/kitchen-cup.webp", name: "Fifth Cup", about: "Coffee and bakery", wait: 5, until: at(21) },
];

export const DISHES: Dish[] = [
  { id: "koshary", photo: "/work/campus/photos/koshary.webp", kitchenId: "koshary", section: "Bowls", name: "Koshary", about: "Rice, lentils, pasta, tomato sauce", price: 65, calories: 620, contains: [], options: [SIZE, HEAT, TOPS] },
  { id: "hummus", photo: "/work/campus/photos/hummus.webp", kitchenId: "koshary", section: "Bowls", name: "Hummus", about: "Chickpeas, tahini, oil, lemon", price: 45, calories: 410, contains: ["sesame"], options: [HEAT, BREAD] },
  { id: "lentil", photo: "/work/campus/photos/lentil.webp", kitchenId: "koshary", section: "Bowls", name: "Lentil soup", about: "With toasted bread and lemon", price: 50, calories: 290, contains: ["wheat"], options: [HEAT] },
  { id: "taameya", photo: "/work/campus/photos/taameya.webp", kitchenId: "koshary", section: "Sandwiches", name: "Taameya", about: "Fava falafel, salad, tahini", price: 30, calories: 380, contains: ["sesame", "wheat"], options: [BREAD, HEAT] },
  { id: "rice-pudding", photo: "/work/campus/photos/rice-pudding.webp", kitchenId: "koshary", section: "Sweet", name: "Rice pudding", about: "Cold, with cinnamon", price: 40, calories: 340, contains: ["milk"], options: [] },
  { id: "chicken", photo: "/work/campus/photos/chicken.webp", kitchenId: "grill", section: "Plates", name: "Grilled chicken", about: "Quarter chicken, two sides", price: 145, calories: 710, contains: [], options: [SIDES] },
  { id: "kofta", photo: "/work/campus/photos/kofta.webp", kitchenId: "grill", section: "Plates", name: "Kofta", about: "Charcoal beef kofta, two sides", price: 160, calories: 780, contains: [], options: [SIDES] },
  { id: "shawarma", photo: "/work/campus/photos/shawarma.webp", kitchenId: "grill", section: "Sandwiches", name: "Chicken shawarma", about: "Garlic sauce and pickles", price: 95, calories: 560, contains: ["wheat", "milk"], options: [BREAD, HEAT] },
  { id: "hawawshi", photo: "/work/campus/photos/hawawshi.webp", kitchenId: "grill", section: "Sandwiches", name: "Hawawshi", isSoldOut: true, about: "Baked bread filled with spiced beef", price: 85, calories: 690, contains: ["wheat"], options: [HEAT] },
  { id: "salad", photo: "/work/campus/photos/salad.webp", kitchenId: "grill", section: "Salads", name: "Greek salad", about: "Feta, olives, cucumber, tomato", price: 80, calories: 310, contains: ["milk"], options: [] },
  { id: "latte", photo: "/work/campus/photos/latte.webp", kitchenId: "cup", section: "Coffee", name: "Iced latte", about: "Double shot", price: 75, calories: 180, contains: ["milk"], options: [MILK] },
  { id: "turkish", photo: "/work/campus/photos/turkish.webp", kitchenId: "cup", section: "Coffee", name: "Turkish coffee", about: "Say how sweet", price: 40, calories: 15, contains: [], options: [{ name: "Sugar", most: 1, choices: [{ name: "None" }, { name: "Medium" }, { name: "Sweet" }] }] },
  { id: "croissant", photo: "/work/campus/photos/croissant.webp", kitchenId: "cup", section: "Bakery", name: "Croissant", about: "Butter, baked at 07:00", price: 50, calories: 330, contains: ["wheat", "milk", "egg"], options: [] },
];

export const getKitchen = (id: string) => KITCHENS.find((kitchen) => kitchen.id === id) ?? KITCHENS[0];
export const getDish = (id: string) => DISHES.find((dish) => dish.id === id) ?? DISHES[0];
export const getDishes = (kitchenId: string) => DISHES.filter((dish) => dish.kitchenId === kitchenId);

export type Picks = Record<string, string[]>;

/** The first choice is picked when a person must pick one. */
export const getFirstPicks = ({ options }: Dish): Picks => Object.fromEntries(options.map(({ name, most, choices }) => [name, most === 1 ? [choices[0].name] : []]));

export const getPrice = ({ price, options }: Dish, picks: Picks) =>
  options.reduce((sum, { name, choices }) => sum + choices.filter((choice) => picks[name]?.includes(choice.name)).reduce((extra, choice) => extra + (choice.price ?? 0), 0), price);
