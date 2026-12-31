const EAN_LENGTH = 13;
const ODD_WEIGHT = 1;
const EVEN_WEIGHT = 3;
const FIRST_FREE_SERIAL = 47;
const ISRC_FORMAT = /^[A-Z]{2}-[A-Z0-9]{3}-\d{2}-\d{5}$/;

function getCheckDigit(body: string) {
  const sum = [...body].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? EVEN_WEIGHT : ODD_WEIGHT), 0);
  return String((10 - (sum % 10)) % 10);
}

/** NOTE: codes that start with 200 are kept for use inside shops, so no real release has one. */
export function toUpc(serial: number) {
  const body = `200126${String(serial).padStart(6, "0")}`;
  return body + getCheckDigit(body);
}

/** NOTE: "ZZ" is not a country, so these can never be the codes of real recordings. */
export function toIsrc(serial: number) {
  return `ZZ-RN1-26-${String(serial).padStart(5, "0")}`;
}

function findFree(toCode: (serial: number) => string, usedCodes: string[]) {
  let serial = FIRST_FREE_SERIAL;
  while (usedCodes.includes(toCode(serial))) serial += 1;
  return toCode(serial);
}

export function getFreeUpc(usedCodes: string[]) {
  return findFree(toUpc, usedCodes);
}

export function getFreeIsrc(usedCodes: string[]) {
  return findFree(toIsrc, usedCodes);
}

/** Returns what is wrong with a release code, or null when it can be used. */
export function getUpcProblem(value: string, usedCodes: string[]) {
  if (!/^\d+$/.test(value)) return "Use digits only.";
  if (value.length !== EAN_LENGTH) return `This code has ${value.length} digits. It needs ${EAN_LENGTH}.`;
  if (getCheckDigit(value.slice(0, -1)) !== value.at(-1)) return "The last digit does not fit the others. Check for a typing mistake.";
  if (usedCodes.includes(value)) return "Another release already uses this code.";
  return null;
}

/** Returns what is wrong with a song or video code, or null when it can be used. */
export function getIsrcProblem(value: string, usedCodes: string[]) {
  if (!ISRC_FORMAT.test(value)) return "Write it like ZZ-RN1-26-00047.";
  if (usedCodes.includes(value)) return "Another song or video already uses this code.";
  return null;
}
