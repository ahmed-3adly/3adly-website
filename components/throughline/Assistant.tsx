"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

import { ASSISTANT_NAME, findAnswers, getAnswers, type Answer } from "./answers";
import { formatMoney } from "./money";
import { LIMITS } from "./runs";
import { SourceName } from "./SourceName";
import { ThroughlineMark } from "./ThroughlineLogo";
import type { ViewId } from "./views/types";

const MARK_SIZE = 20;
const ICON_SIZE = 16;

interface AssistantProps {
  viewId?: ViewId;
  reconciliationId?: string;
  onNavigate?: (viewId: ViewId, reconciliationId?: string) => void;
  onClose?: () => void;
}

export function Assistant({ viewId = "dashboard", reconciliationId, onNavigate, onClose }: AssistantProps) {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>();
  const answers = query.trim() ? findAnswers(query) : getAnswers(viewId, reconciliationId);
  const current: Answer | undefined = answers.find(({ id }) => id === openId) ?? answers[0];

  return (
    <div className="tl-assist">
      <header>
        <ThroughlineMark size={MARK_SIZE} />
        <h4>{ASSISTANT_NAME}<span>AI agent</span></h4>
        {onClose && <button type="button" className="tl-icon-button" aria-label={`Close ${ASSISTANT_NAME}`} onClick={onClose}><X size={ICON_SIZE} aria-hidden="true" /></button>}
      </header>
      <div className="tl-questions">
        <label className="tl-search"><Search size={ICON_SIZE} aria-hidden="true" /><input type="search" autoFocus={Boolean(onClose)} placeholder="Ask about fees, euro, a deposit" aria-label={`Ask ${ASSISTANT_NAME}`} value={query} onChange={({ target }) => setQuery(target.value)} /></label>
        <ul aria-label="Questions">
          {answers.map(({ id, question }) => <li key={id}><button type="button" aria-pressed={id === current?.id} onClick={() => setOpenId(id)}>{question}</button></li>)}
        </ul>
      </div>
      <div className="tl-answer" aria-live="polite">
        {current ? <AnswerDetail answer={current} onNavigate={onNavigate} /> : <p>This concept only has sample answers. Try fees, euro, bank or deposit.</p>}
      </div>
      <p className="tl-assist-note">Never moves money. Below {LIMITS.matched}% sure, a person decides. Sample answers in this concept.</p>
    </div>
  );
}

function AnswerDetail({ answer: { text, parts = [], checkedIds, action }, onNavigate }: { answer: Answer } & Pick<AssistantProps, "onNavigate">) {
  return (
    <>
      <p>{text}</p>
      {parts.length > 0 && <dl>{parts.map(({ label, cents, isUnexplained }) => <div key={label} data-gap={isUnexplained}><dt>{label}</dt><dd>{formatMoney(cents)}</dd></div>)}</dl>}
      <p className="tl-checked"><span>Checked</span>{checkedIds.map((id) => <SourceName key={id} id={id} />)}</p>
      {onNavigate && <button type="button" className="tl-button" data-main onClick={() => onNavigate(action.viewId, action.reconciliationId)}>{action.label}</button>}
    </>
  );
}
