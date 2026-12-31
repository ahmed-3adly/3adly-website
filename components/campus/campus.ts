export interface Building {
  id: string;
  name: string;
  about: string;
  /** Corner and size on the 340 by 300 plan. */
  box: [x: number, y: number, width: number, height: number];
  /** From the door to the path around the court. */
  way: Point[];
}

export type Point = [x: number, y: number];

export interface BikeStation {
  id: string;
  name: string;
  bikes: number;
  docks: number;
  point: Point;
  buildingId: string;
}

export const PLAN = { width: 340, height: 300 };
/** Plan units a person crosses in one minute. */
const WALK_SPEED = 22;
const BIKE_SPEED = 62;

export const BUILDINGS: Building[] = [
  { id: "gate", name: "Main gate", about: "Buses stop here", box: [14, 236, 62, 46], way: [[76, 259], [110, 259], [110, 200]] },
  { id: "studios", name: "Design studios", about: "Rooms D101 to D230", box: [238, 18, 86, 62], way: [[281, 80], [281, 94], [242, 94]] },
  { id: "library", name: "Library", about: "Open until 22:00", box: [16, 20, 92, 58], way: [[62, 78], [62, 94], [90, 94]] },
  { id: "food", name: "Food court", about: "3 kitchens", box: [128, 214, 84, 52], way: [[170, 214], [170, 200]] },
  { id: "theatre", name: "Theatre", about: "Doors open 20 min before", box: [252, 206, 72, 74], way: [[252, 240], [242, 240], [242, 200]] },
  { id: "labs", name: "Science labs", about: "Rooms S001 to S140", box: [132, 14, 82, 44], way: [[173, 58], [173, 94]] },
  { id: "clinic", name: "Clinic", about: "09:00 to 17:00", box: [16, 112, 56, 48], way: [[72, 136], [90, 136]] },
  { id: "sports", name: "Sports hall", about: "Pool, courts and gym", box: [264, 112, 60, 62], way: [[264, 143], [242, 143]] },
];

export const STATIONS: BikeStation[] = [
  { id: "b-gate", name: "Main gate", bikes: 9, docks: 14, point: [110, 230], buildingId: "gate" },
  { id: "b-studios", name: "Studios", bikes: 4, docks: 12, point: [262, 94], buildingId: "studios" },
  { id: "b-library", name: "Library", bikes: 1, docks: 10, point: [76, 94], buildingId: "library" },
  { id: "b-food", name: "Food court", bikes: 6, docks: 12, point: [196, 200], buildingId: "food" },
  { id: "b-sports", name: "Sports hall", bikes: 0, docks: 8, point: [242, 164], buildingId: "sports" },
];

export const BIKE_PRICE_PER_HOUR = 30;
export const getFare = (minutes: number) => (minutes * BIKE_PRICE_PER_HOUR) / 60;
export const getBuilding = (id: string) => BUILDINGS.find((building) => building.id === id) ?? BUILDINGS[0];
export const getStation = (id: string) => STATIONS.find((station) => station.id === id) ?? STATIONS[0];

/** The path around the court, clockwise from its top left corner. */
const RING: Point[] = [[90, 94], [242, 94], [242, 200], [90, 200]];
const getLength = (points: Point[]) => points.slice(1).reduce((sum, [x, y], index) => sum + Math.abs(x - points[index][0]) + Math.abs(y - points[index][1]), 0);

/** Which side of the path a point is on: side 0 is the top, then clockwise. */
const getSide = ([x, y]: Point) => (y === RING[0][1] && x < RING[1][0] ? 0 : x === RING[1][0] && y < RING[2][1] ? 1 : y === RING[2][1] && x > RING[3][0] ? 2 : 3);

function getClockwise(from: Point, to: Point): Point[] {
  const first = getSide(from);
  const last = getSide(to);
  const start = RING[first];
  const isBehind = first === last && getLength([start, to]) < getLength([start, from]);
  const turns = isBehind ? RING.length : (last - first + RING.length) % RING.length;
  return [from, ...Array.from({ length: turns }, (_, index) => RING[(first + index + 1) % RING.length]), to];
}

/** Door to door on the paths, the shorter way around the court. */
export function getRoute(from: Building, to: Building): Point[] {
  const start = from.way[from.way.length - 1];
  const end = to.way[to.way.length - 1];
  const right = getClockwise(start, end);
  const left = getClockwise(end, start).toReversed();
  return [...from.way, ...(getLength(right) <= getLength(left) ? right : left), ...to.way.toReversed()];
}

export function getTrip(from: Building, to: Building) {
  const distance = getLength(getRoute(from, to));
  return { walk: Math.max(1, Math.round(distance / WALK_SPEED)), bike: Math.max(1, Math.round(distance / BIKE_SPEED)) };
}

/** Where a person is after a part of the route, 0 to 1. */
export function getPointOn(route: Point[], part: number): Point {
  let left = getLength(route) * Math.min(1, part);
  for (let index = 1; index < route.length; index += 1) {
    const [ax, ay] = route[index - 1];
    const [bx, by] = route[index];
    const step = Math.abs(bx - ax) + Math.abs(by - ay);
    if (left <= step && step > 0) return [ax + ((bx - ax) * left) / step, ay + ((by - ay) * left) / step];
    left -= step;
  }
  return route[route.length - 1];
}

/** Stations sorted by the walk to a building. */
export const getNearStations = (building: Building) => STATIONS.toSorted((a, b) => getTrip(building, getBuilding(a.buildingId)).walk - getTrip(building, getBuilding(b.buildingId)).walk);
