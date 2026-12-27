import { type Basket } from "../catalog";
import type { CouponCode } from "../coupons";
import type { ScreenName } from "../useGrosy";

export const REVIEW_TOTAL = 251;
export const CRITICAL_TOTAL = 135;

export const COMPLAINTS = [
  { theme: "Support can’t be reached, or doesn’t solve it", count: 44, answer: "Report a missing item and pick a refund from the order screen, or ask for a person." },
  { theme: "Late, or the promised time changes", count: 29, answer: "The delivery hour is visible on Home and chosen before payment." },
  { theme: "High or unexpected fees", count: 19, answer: "Delivery is inside the total from the first item, and checkout offers the best coupon." },
  { theme: "Missing, wrong or out-of-stock items", count: 16, answer: "Low stock is flagged on the card, and one choice covers the whole basket." },
  { theme: "Refund or payment problems", count: 15, answer: "The shopper decides where the money goes." },
  { theme: "Search or browsing fails", count: 9, answer: "Departments, shelves and filters share one screen. Search accepts Arabic and English in either version." },
];

export const SOURCES = [
  { label: "Baymard: grocery substitutions", href: "https://baymard.com/blog/grocery-substitutions" },
  { label: "Baymard: online grocery UX 2026", href: "https://baymard.com/blog/online-grocery-ecommerce-ux-2026" },
  { label: "Apple: right-to-left guidelines", href: "https://developer.apple.com/design/human-interface-guidelines/right-to-left" },
];

const SAMPLE_BASKET: Basket = { banana: 1, "nescafe-classic": 1, nutella: 1 };

interface ScreenStory {
  screen: ScreenName;
  title: string;
  body: string;
  basket: Basket;
  shopper: "guest" | "member";
  coupon?: CouponCode;
}

export const SCREEN_STORIES: ScreenStory[] = [
  { screen: "home", title: "Home opens on the answer", body: "A returning shopper usually wants last week’s basket. It sits at the top with its full price. They untick what is still at home, or order it all in one tap. Offers, departments and brands follow for everyone who came to browse.", basket: {}, shopper: "member" },
  { screen: "search", title: "Search that adds", body: "Quantity changes happen in the list, so nobody has to open a product page to buy milk. The basket bar keeps the total with delivery in view.", basket: SAMPLE_BASKET, shopper: "guest" },
  { screen: "product", title: "Everything the pack says", body: "In a shop you turn the pack over. Here the page does it: fat, sugar and salt marked low, medium or high, then ingredients, allergens and storage. Low stock and the closest match are shown before the order, so the surprise does not wait at the door.", basket: { "nescafe-classic": 1 }, shopper: "guest" },
  { screen: "cart", title: "One choice for the whole basket", body: "Baymard found that 76% of test users had some difficulty with substitutions, often because they had to choose item by item. Here it is a single decision.", basket: { "almarai-laban": 1, "nescafe-classic": 1 }, shopper: "guest" },
  { screen: "checkout", title: "A checkout that is already filled in", body: "Each answer takes one line and opens only to be changed. The best coupon for the basket is offered without a code hunt, and the saving shows in the total. A guest adds a location and a mobile number, and the main button always names the next missing step.", basket: SAMPLE_BASKET, shopper: "member", coupon: "GROSY10" },
  { screen: "tracking", title: "Help lives on the order", body: "Tracking and problem solving share a screen. A guest can also save their details here, after the order, when an account finally has a benefit.", basket: SAMPLE_BASKET, shopper: "guest" },
];
