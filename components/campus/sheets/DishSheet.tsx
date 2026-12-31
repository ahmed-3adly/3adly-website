import { type CSSProperties, useState } from "react";
import { Minus, Plus } from "lucide-react";

import { type Dish, getDish, getFirstPicks, getPrice, type OptionGroup } from "../dining";
import { DishPhoto } from "../DishPhoto";
import { toMoney } from "../format";
import type { Campus, Line } from "../useCampus";

const MOST = 9;
/** Four options wrap as three and one, so they stand two by two. */
const EVEN_CHOICES = 4;
const NOTE_LENGTH = 60;

export function DishSheet({ campus, dish, line }: { campus: Campus; dish: Dish; line?: number }) {
  const old: Line | undefined = line === undefined ? undefined : campus.lines[line];
  const [picks, setPicks] = useState(old?.picks ?? getFirstPicks(getDish(dish.id)));
  const [note, setNote] = useState(old?.note ?? "");
  const [count, setCount] = useState(old?.count ?? 1);

  function handlePick({ name, most }: OptionGroup, choice: string) {
    const current = picks[name] ?? [];
    const next = most === 1 ? [choice] : current.includes(choice) ? current.filter((item) => item !== choice) : [...current, choice];
    if (next.length <= most) setPicks({ ...picks, [name]: next });
  }

  return (
    <>
      {dish.photo && <DishPhoto dish={dish} shape="wide" />}
      <p className="cp-lede">{dish.about}. {dish.calories} calories. {dish.contains.length > 0 ? `Contains ${dish.contains.join(" and ")}.` : "No common allergens."}</p>
      {dish.options.map((group) => {
        const picked = picks[group.name] ?? [];
        return (
          <fieldset key={group.name} className="cp-options">
            <legend>{group.name}{group.most > 1 && <small>{picked.length} of {group.most}</small>}</legend>
            <div className="cp-chips" data-columns={group.choices.length === EVEN_CHOICES ? 2 : undefined} style={{ "--cp-columns": 2 } as CSSProperties}>{group.choices.map(({ name, price }) => <button key={name} type="button" aria-pressed={picked.includes(name)} disabled={group.most > 1 && picked.length === group.most && !picked.includes(name)} onClick={() => handlePick(group, name)}>{name}{price && <small>+{price}</small>}</button>)}</div>
          </fieldset>
        );
      })}
      <label className="cp-field"><span>Note for the kitchen</span><input type="text" value={note} maxLength={NOTE_LENGTH} placeholder="No nuts, please" onChange={(event) => setNote(event.target.value)} /></label>
      <div className="cp-pay">
        <div className="cp-count"><button type="button" className="cp-round" aria-label="One less" disabled={count === 1} onClick={() => setCount(count - 1)}><Minus size={17} aria-hidden="true" /></button><output>{count}</output><button type="button" className="cp-round" aria-label="One more" disabled={count === MOST} onClick={() => setCount(count + 1)}><Plus size={17} aria-hidden="true" /></button></div>
        <button type="button" className="cp-button" onClick={() => campus.saveLine({ dishId: dish.id, picks, count, note: note.trim() }, line)}>{old ? "Save" : "Add"}, {toMoney(getPrice(dish, picks) * count)} EGP</button>
      </div>
    </>
  );
}
