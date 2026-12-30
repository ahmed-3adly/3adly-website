const FORMAT = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const CENTS = 100;

export const formatMoney = (cents: number) => FORMAT.format(cents / CENTS);
export const formatCount = (count: number) => count.toLocaleString("en-US");
