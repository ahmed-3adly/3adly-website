import { useState } from "react";

import { Chips } from "../Chips";
import { FRIENDS } from "../campusLife";
import type { Campus } from "../useCampus";

export function SendSheet({ campus }: { campus: Campus }) {
  const [friend, setFriend] = useState(FRIENDS[0]);
  const [amount, setAmount] = useState("50");
  const value = Number(amount);
  const isTooMuch = value > campus.balance;
  return (
    <>
      <Chips label="Friend" options={FRIENDS} value={friend} onPick={setFriend} />
      <label className="cp-field"><span>Amount in EGP</span><input inputMode="numeric" value={amount} aria-invalid={isTooMuch || undefined} onChange={(event) => setAmount(event.target.value.replace(/\D/g, ""))} /></label>
      <p className="cp-hint" data-wrong={isTooMuch || undefined}>{isTooMuch ? `You have ${campus.balance} EGP.` : `You will have ${campus.balance - value} EGP left.`}</p>
      <button type="button" className="cp-button" disabled={value === 0 || isTooMuch} onClick={() => campus.send(friend, value)}>Send to {friend.split(" ")[0]}</button>
    </>
  );
}
