import { reduceCatalog, type CatalogAction } from "./actions/catalogActions";
import { reduceDeliveries, type DeliveryAction } from "./actions/deliveryActions";
import { reduceSettings, type SettingsAction } from "./actions/settingsActions";
import type { Desk } from "./desk";

export type DeskAction = DeliveryAction | CatalogAction | SettingsAction;

/** Each part changes only the desk for its own actions, and passes the others through. */
export function reduceDesk(desk: Desk, action: DeskAction): Desk {
  return [reduceDeliveries, reduceCatalog, reduceSettings].reduce((current, reduce) => reduce(current, action), desk);
}
