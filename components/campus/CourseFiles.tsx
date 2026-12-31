import { Check, Download } from "lucide-react";

import type { Coursework } from "./coursework";
import type { Campus } from "./useCampus";

export function CourseFiles({ campus, work: { files } }: { campus: Campus; work: Coursework }) {
  const { savedFiles, setSavedFiles } = campus;
  return (
    <>
      <ul className="cp-files">
        {files.map(({ id, name, week, size }) => {
          const isSaved = savedFiles.includes(id);
          return <li key={id}><span aria-hidden="true">PDF</span><p><strong>{name}</strong><small>Week {week}, {size}</small></p><button type="button" className="cp-round" aria-pressed={isSaved} aria-label={isSaved ? `Remove ${name} from this phone` : `Keep ${name} on this phone`} onClick={() => setSavedFiles(isSaved ? savedFiles.filter((file) => file !== id) : [...savedFiles, id])}>{isSaved ? <Check size={19} aria-hidden="true" /> : <Download size={19} aria-hidden="true" />}</button></li>;
        })}
      </ul>
      <p className="cp-hint">Files you keep open without internet, also on the bus.</p>
    </>
  );
}
