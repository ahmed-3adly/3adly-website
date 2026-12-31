import { toMoney } from "./format";
import type { Campus } from "./useCampus";

interface PayBarProps {
  campus: Campus;
  price: number;
  label: string;
  isOff?: boolean;
  onPay: () => void;
}

/** Every service is paid here, so the price, the balance and the button never change place. */
export function PayBar({ campus, price, label, isOff, onPay }: PayBarProps) {
  const isShort = price > campus.balance;
  return (
    <div className="cp-pay">
      <p><span>{price === 0 ? "Free" : `${toMoney(price)} EGP`}</span><small data-short={isShort || undefined}>{isShort ? "Not enough in your wallet" : `Wallet: ${toMoney(campus.balance)} EGP`}</small></p>
      <button type="button" className="cp-button" disabled={isOff} onClick={onPay}>{isShort ? "Top up" : label}</button>
    </div>
  );
}
