/** Marks and files for each course. The sums on the screens are calculated from these. */
export interface Mark {
  name: string;
  /** Part of the final mark, in percent. */
  weight: number;
  score?: number;
  average?: number;
}

export interface CourseFile {
  id: string;
  name: string;
  week: number;
  size: string;
}

export interface Coursework {
  code: string;
  credits: number;
  days: string;
  absences: number;
  news: string;
  marks: Mark[];
  files: CourseFile[];
}

export const MOST_ABSENCES = 6;
export const GOALS = [{ name: "A", from: 90 }, { name: "B+", from: 85 }, { name: "B", from: 80 }];

export const COURSEWORK: Record<string, Coursework> = {
  studio: {
    code: "ARC 301", credits: 6, days: "Sunday and Thursday", absences: 1, news: "Bring your section model tomorrow. We pin up at 12:00.",
    marks: [{ name: "Site study", weight: 15, score: 91, average: 82 }, { name: "Concept model", weight: 20, score: 84, average: 78 }, { name: "Mid term review", weight: 25, score: 88, average: 80 }, { name: "Section model", weight: 10 }, { name: "Final review", weight: 30 }],
    files: [{ id: "s1", name: "How to cut a section", week: 9, size: "4.2 MB" }, { id: "s2", name: "Site plan, 1 to 200", week: 8, size: "11 MB" }, { id: "s3", name: "Marking guide", week: 1, size: "0.3 MB" }],
  },
  physics: {
    code: "ARC 214", credits: 3, days: "Tuesday and Thursday", absences: 3, news: "The exercise is open until Sunday night.",
    marks: [{ name: "Quiz 1", weight: 10, score: 76, average: 74 }, { name: "Quiz 2", weight: 10, score: 82, average: 71 }, { name: "Lab report", weight: 20, score: 79, average: 77 }, { name: "Heat loss exercise", weight: 20 }, { name: "Final exam", weight: 40 }],
    files: [{ id: "p1", name: "Heat loss exercise", week: 9, size: "0.6 MB" }, { id: "p2", name: "Slides, walls and air", week: 8, size: "7.8 MB" }, { id: "p3", name: "Lab safety", week: 1, size: "0.4 MB" }],
  },
  history: {
    code: "ARC 220", credits: 3, days: "Monday and Thursday", absences: 0, news: "Next Monday we meet at Bab Zuweila, not in class.",
    marks: [{ name: "Reading notes", weight: 20, score: 93, average: 84 }, { name: "Walk and sketch", weight: 25, score: 90, average: 81 }, { name: "Essay", weight: 25 }, { name: "Final exam", weight: 30 }],
    files: [{ id: "h1", name: "Essay guide", week: 9, size: "0.5 MB" }, { id: "h2", name: "Map of the old city, 1800", week: 7, size: "14 MB" }],
  },
};

export const getCoursework = (id: string) => COURSEWORK[id] ?? COURSEWORK.studio;

const isMarked = (mark: Mark): mark is Mark & { score: number } => mark.score !== undefined;
const toPoints = (marks: Mark[]) => marks.filter(isMarked).reduce((sum, { weight, score }) => sum + weight * score, 0);
export const getDoneWeight = (marks: Mark[]) => marks.filter(isMarked).reduce((sum, { weight }) => sum + weight, 0);
export const getScore = (marks: Mark[]) => Math.round(toPoints(marks) / getDoneWeight(marks));
/** The average a student needs in everything that is left, to end at this mark. */
export const getNeeded = (marks: Mark[], goal: number) => Math.ceil((goal * 100 - toPoints(marks)) / (100 - getDoneWeight(marks)));
