export interface Book {
  id: string;
  name: string;
  by: string;
  shelf: string;
  /** Where the shelf is on the floor plan of the library. */
  room: string;
  free: number;
}

export const BOOKS: Book[] = [
  { id: "cities", name: "Invisible Cities", by: "Italo Calvino", shelf: "C 14", room: "Shelves A to F", free: 2 },
  { id: "death", name: "The Death and Life of Great American Cities", by: "Jane Jacobs", shelf: "J 03", room: "Shelves G to M", free: 1 },
  { id: "palace", name: "Palace Walk", by: "Naguib Mahfouz", shelf: "M 21", room: "Shelves G to M", free: 3 },
  { id: "thinking", name: "Thinking Architecture", by: "Peter Zumthor", shelf: "Z 02", room: "Shelves N to Z", free: 0 },
  { id: "skin", name: "The Eyes of the Skin", by: "Juhani Pallasmaa", shelf: "P 08", room: "Shelves N to Z", free: 1 },
  { id: "pattern", name: "A Pattern Language", by: "Christopher Alexander", shelf: "A 05", room: "Shelves A to F", free: 0 },
];
