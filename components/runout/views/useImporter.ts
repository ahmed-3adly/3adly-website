import { useEffect, useState } from "react";

import { PACKAGE_RELEASES } from "../catalog";
import { getUpcProblem, toUpc } from "../codes";
import { useDesk } from "../DeskProvider";

export interface ImportRow {
  id: string;
  title: string;
  artist: string;
  kind: string;
  tracks: number;
  problem?: { field: string; found: string; message: string; suggestion: string };
}

export const IMPORT_STEPS = ["Create artist", "Upload cover", "Create release", "Upload tracks", "Upload videos", "Upload documents", "Upload moving covers"];
const STEP_MS = 520;
const DATE_FORMAT = /^\d{2}\/\d{2}\/\d{4}$/;

const ROWS: ImportRow[] = [
  { id: "i1", title: "Mamnoua El Hob", artist: "Mohammed Abdel Wahab", kind: "Album", tracks: 3 },
  { id: "i2", title: "Ya Halawet El Donia", artist: "Fathiyya Ahmed", kind: "Single", tracks: 1, problem: { field: "UPC", found: "", message: "The release code is empty. Stores cannot take a release without one.", suggestion: toUpc(48) } },
  { id: "i3", title: "Ana Alby Dalili", artist: "Laila Mourad", kind: "Single", tracks: 1 },
  { id: "i4", title: "Asmar Malak Rouhi", artist: "Mounira El Mahdeya", kind: "Single", tracks: 1 },
  { id: "i5", title: "Samahto Be Ersal El Domou", artist: "Salama Hegazi", kind: "Single", tracks: 1, problem: { field: "Release date", found: "2026-13-05", message: "There is no month 13. Write the date as day/month/year.", suggestion: "05/12/2026" } },
];

function getProblem({ field }: NonNullable<ImportRow["problem"]>, value: string, usedCodes: string[]) {
  if (field === "UPC") return getUpcProblem(value, usedCodes);
  return DATE_FORMAT.test(value) ? null : "Write the date as day/month/year, like 05/12/2026.";
}

function toRelease({ title, problem }: ImportRow, value: string) {
  const release = PACKAGE_RELEASES.find((item) => item.title === title);
  if (!release) return undefined;
  return problem?.field === "UPC" ? { ...release, upc: value } : { ...release, date: value.split("/").reverse().join("-") };
}

export function useImporter() {
  const { desk, dispatch } = useDesk();
  const [rows, setRows] = useState(ROWS);
  const [step, setStep] = useState(-1);
  const isRunning = step >= 0 && step < IMPORT_STEPS.length;
  const isDone = step >= IMPORT_STEPS.length;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => setStep(step + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [isRunning, step]);

  /** Returns what is still wrong, or null when the release went in. */
  const retry = (row: ImportRow, value: string) => {
    const wrong = row.problem ? getProblem(row.problem, value, desk.releases.filter(({ title }) => title !== row.title).map(({ upc }) => upc)) : null;
    if (wrong || !row.problem) return wrong;
    setRows((current) => current.map((item) => (item.id === row.id ? { ...item, problem: undefined } : item)));
    dispatch({ type: "import", title: row.title, release: toRelease(row, value), changes: [{ field: row.problem.field, before: row.problem.found || "Empty", after: value }] });
    return null;
  };

  return { rows, step, isRunning, isDone, start: () => setStep(0), restart: () => { setRows(ROWS); setStep(-1); }, retry };
}
