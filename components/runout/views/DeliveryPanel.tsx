"use client";

import { AskDelete } from "../AskDelete";
import { findRelease } from "../catalog";
import { isBlocked, isLive, type Delivery } from "../deliveries";
import { useDesk } from "../DeskProvider";
import { Panel } from "../Panel";
import { Ring } from "../Ring";
import { FixForm } from "./FixForm";

interface DeliveryPanelProps {
  delivery: Delivery;
  onClose: () => void;
}

export function DeliveryPanel({ delivery, onClose }: DeliveryPanelProps) {
  const { desk, dispatch, sendAgain, openView } = useDesk();
  const { id, store, territory, status, reason, todo, fix, format, size, attempts } = delivery;

  return (
    <Panel title={findRelease(desk.releases, delivery.releaseId).title} note={`${store}, ${territory}`} onClose={onClose}>
      <div aria-live="polite"><Ring status={status} /></div>
      {status === "sending" && <p className="ro-sending"><span />Sending to {store}</p>}
      {isBlocked(delivery) && fix && (
        <section className="ro-reason">
          <h5>{status === "refused" ? `Why ${store} refused it` : "Why it stopped"}</h5>
          <p>{reason}</p>
          <p><strong>{todo}</strong></p>
          <FixForm fix={fix} onSend={(newValue) => sendAgain(id, newValue)} />
        </section>
      )}
      {status === "changed" && <section className="ro-update"><p>Someone changed this release after it was sent. {store} still shows the old one.</p><button type="button" className="ro-button" onClick={() => sendAgain(id)}>Send the update</button></section>}
      {status === "removed" && <section className="ro-update"><button type="button" className="ro-button" onClick={() => sendAgain(id)}>Send it again</button></section>}
      <section>
        <h5>What happened</h5>
        <ol className="ro-attempts">
          {attempts.map(({ what, who, when, isFailed }) => <li key={what + when} data-failed={isFailed}><strong>{what}{isFailed && ", failed"}</strong><span>{who}, {when}</span></li>)}
        </ol>
      </section>
      <dl className="ro-facts"><div><dt>Audio</dt><dd>{format}</dd></div><div><dt>Package</dt><dd>{size}</dd></div></dl>
      <button type="button" className="ro-link" onClick={() => openView("releases", delivery.releaseId)}>Open the release</button>
      {isLive(delivery) && <AskDelete label={`Take down from ${store}`} confirm="Take it down" warning={`People will not find this release on ${store} any more. You can send it again later.`} onConfirm={() => dispatch({ type: "take-down", id })} />}
    </Panel>
  );
}
