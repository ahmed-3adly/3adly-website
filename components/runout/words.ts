/** "1 release", "4 releases". */
export function toCount(count: number, plural: string) {
  return `${count} ${count === 1 ? plural.replace(/s$/, "") : plural}`;
}
