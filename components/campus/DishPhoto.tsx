import type { Dish } from "./dining";
import { Photo } from "./Photo";

export const DishPhoto = ({ dish, shape }: { dish: Dish; shape?: "wide" }) => <Photo src={dish.photo} shape={shape}>{dish.name.slice(0, 2)}</Photo>;
