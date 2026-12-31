import type { NextStep } from "./handOffs";
import { Row } from "./Row";
import { getService } from "./services";

/** Closes every booking: the service hands the student to the next one. */
export function NextSteps({ steps }: { steps: NextStep[] }) {
  if (steps.length === 0) return null;
  return (
    <section className="cp-next">
      <h4 className="cp-title">Next</h4>
      <ul className="cp-list">
        {steps.map(({ service, title, detail, onOpen }) => { const Icon = getService(service).icon; return <Row key={title} lead={<Icon size={19} aria-hidden="true" />} title={title} detail={detail} onOpen={onOpen} />; })}
      </ul>
    </section>
  );
}
