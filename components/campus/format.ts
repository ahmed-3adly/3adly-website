const HOUR = 60;

export const at = (hour: number, minute = 0) => hour * HOUR + minute;
export const toClock = (minutes: number) => `${String(Math.floor(minutes / HOUR)).padStart(2, "0")}:${String(Math.floor(minutes % HOUR)).padStart(2, "0")}`;
export const toMoney = (amount: number) => (Number.isInteger(amount) ? `${amount}` : amount.toFixed(2));
export const toCount = (count: number, one: string) => `${count} ${one}${count === 1 ? "" : "s"}`;
/** For a name inside a sentence, where "room D214" must keep its capital D. */
export const toInline = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "20 min" or "1 h 10". */
export const toWait = (minutes: number) => (minutes < HOUR ? `${minutes} min` : `${Math.floor(minutes / HOUR)} h ${String(minutes % HOUR).padStart(2, "0")}`);
