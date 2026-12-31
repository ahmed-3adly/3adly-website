import { getDishes, KITCHENS } from "../dining";
import { toClock } from "../format";
import type { Campus } from "../useCampus";
import { DishPhoto } from "../DishPhoto";
import { Photo } from "../Photo";

export function DiningView({ campus }: { campus: Campus }) {
  return (
    <ul className="cp-kitchens">
      {KITCHENS.map(({ id, name, about, wait, until, photo }) => (
        <li key={id}><button type="button" onClick={() => campus.open("kitchen", id)}>
          {photo ? <Photo src={photo} shape="wide">{name}</Photo> : <span className="cp-kitchen-photos">{getDishes(id).slice(0, 3).map((dish) => <DishPhoto key={dish.id} dish={dish} />)}</span>}
          <span className="cp-kitchen-text"><strong>{name}</strong><small>{about}</small><b>{campus.now + wait > until ? "Closed" : `Ready ${toClock(campus.now + wait)}`}</b><small>Until {toClock(until)}</small></span>
        </button></li>
      ))}
    </ul>
  );
}
