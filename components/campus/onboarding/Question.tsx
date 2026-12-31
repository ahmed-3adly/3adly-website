import type { ReactNode } from "react";

interface QuestionProps {
  title: string;
  children: ReactNode;
  /** What the answer changes in the app, shown while choosing. */
  result?: ReactNode;
  action: string;
  onNext: () => void;
  other?: { name: string; onPick: () => void };
}

export function Question({ title, children, result, action, onNext, other }: QuestionProps) {
  return (
    <div className="cp-question">
      <h3 tabIndex={-1}>{title}</h3>
      <div className="cp-question-body">{children}</div>
      {result && <div className="cp-question-result" aria-live="polite">{result}</div>}
      <div className="cp-question-end"><button type="button" className="cp-button" onClick={onNext}>{action}</button>{other && <button type="button" className="cp-link" onClick={other.onPick}>{other.name}</button>}</div>
    </div>
  );
}
