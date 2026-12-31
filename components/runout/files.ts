import type { Release } from "./catalog";

/** Excel needs this mark to read Arabic letters. */
const BYTE_ORDER_MARK = "\ufeff";

function toCell(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

function toXml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

export function saveFile(name: string, text: string, type: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function saveCsv(name: string, columns: string[], rows: string[][]) {
  saveFile(`${name}.csv`, BYTE_ORDER_MARK + [columns, ...rows].map((row) => row.map(toCell).join(",")).join("\n"), "text/csv");
}

export function saveReleaseXml({ title, titleAr, artist, upc, date, tracks }: Release) {
  const songs = tracks.map(({ name, nameAr, isrc, length }) => `    <track isrc="${toXml(isrc)}" length="${toXml(length)}"><name lang="en">${toXml(name)}</name><name lang="ar">${toXml(nameAr)}</name></track>`);
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', "<!-- Sample from a portfolio page -->", `<release upc="${toXml(upc)}" date="${toXml(date)}">`, `  <title lang="en">${toXml(title)}</title>`, `  <title lang="ar">${toXml(titleAr)}</title>`, `  <artist>${toXml(artist)}</artist>`, "  <tracks>", ...songs, "  </tracks>", "</release>"];
  saveFile(`${upc}.xml`, lines.join("\n"), "application/xml");
}
