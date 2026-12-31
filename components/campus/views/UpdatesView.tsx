import { MessageSwitches } from "../MessageSwitches";
import { Row } from "../Row";
import { getService } from "../services";
import { getUpdates } from "../updates";
import type { Campus } from "../useCampus";

export function UpdatesView({ campus }: { campus: Campus }) {
  const updates = getUpdates(campus);
  return (
    <>
      <p className="cp-lede">Only things you booked, borrowed or have to hand in.</p>
      {updates.length === 0 && <p className="cp-empty">Nothing needs you now.</p>}
      <ul className="cp-list">{updates.map(({ id, service, title, detail, place }) => { const Icon = getService(service).icon; return <Row key={id} lead={<Icon size={19} aria-hidden="true" />} title={title} detail={detail} onOpen={() => campus.open(place.view, place.id)} />; })}</ul>
      <h4 className="cp-title">What we may tell you</h4>
      <MessageSwitches campus={campus} />
    </>
  );
}
