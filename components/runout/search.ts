export function isMatch(query: string, ...texts: string[]) {
  return texts.join(" ").toLowerCase().includes(query.trim().toLowerCase());
}
