import { useState } from "react";

import { Chips } from "../Chips";
import { getDishes, getKitchen } from "../dining";
import { DishPhoto } from "../DishPhoto";
import { toClock, toCount, toMoney } from "../format";
import { Photo } from "../Photo";
import { type Campus, getCartTotal } from "../useCampus";

const ALL = "All";

export function KitchenView({ campus }: { campus: Campus }) {
  const [section, setSection] = useState(ALL);
  const { lines } = campus;
  const kitchen = getKitchen(campus.here.id ?? "");
  const dishes = getDishes(kitchen.id);
  const isClosed = campus.now + kitchen.wait > kitchen.until;
  const count = lines.reduce((sum, line) => sum + line.count, 0);
  return (
    <>
      {kitchen.photo && <Photo src={kitchen.photo} shape="wide">{kitchen.name}</Photo>}
      <p className="cp-lede">{kitchen.about}. {isClosed ? "Closed now. Opens tomorrow at 08:00." : `Order now, ready at ${toClock(campus.now + kitchen.wait)}. Open until ${toClock(kitchen.until)}.`}</p>
      <Chips label="Menu" options={[ALL, ...new Set(dishes.map((dish) => dish.section))]} value={section} onPick={setSection} />
      <ul className="cp-dishes">
        {dishes.filter((dish) => section === ALL || dish.section === section).map((dish) => (
          <li key={dish.id}><button type="button" disabled={dish.isSoldOut} onClick={() => campus.setSheet({ kind: "dish", id: dish.id })}><DishPhoto dish={dish} /><span><strong>{dish.name}</strong><small>{dish.about}</small><b>{dish.isSoldOut ? "Sold out today" : `${dish.price} EGP`}</b></span></button></li>
        ))}
      </ul>
      {count > 0 && <div className="cp-pay"><p><span>{toMoney(getCartTotal(lines))} EGP</span><small>{toCount(count, "item")}</small></p><button type="button" className="cp-button" onClick={() => campus.open("cart")}>See order</button></div>}
    </>
  );
}
