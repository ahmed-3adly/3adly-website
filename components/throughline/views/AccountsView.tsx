"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { ACCOUNT_GROUPS, BALANCE_DATE } from "../data";
import { formatCount, formatMoney } from "../money";
import { getSource } from "../network";
import { SourceIcon } from "../SourceIcon";
import { StatusMark } from "../StatusMark";

const COLUMNS = [{ label: "Account" }, { label: "Number" }, { label: "Type" }, { label: "Fed by" }, { label: "Transactions", isNumber: true }, { label: "Balance", isNumber: true }, { label: "Status" }];
const ALL_NAMES = ACCOUNT_GROUPS.map(({ name }) => name);

export function AccountsView() {
  const [openNames, setOpenNames] = useState(ALL_NAMES);
  const toggle = (name: string) => setOpenNames(openNames.includes(name) ? openNames.filter((other) => other !== name) : [...openNames, name]);

  return (
    <div className="tl-sheet">
      <div className="tl-toolbar"><p>Starting balances count from <b>{BALANCE_DATE}</b>. Older transactions are imported, but not posted.</p></div>
      <div className="tl-table">
        <table role="table" aria-label="Accounts">
          <thead role="rowgroup"><tr role="row">{COLUMNS.map(({ label, isNumber }) => <th key={label} role="columnheader" scope="col" data-number={isNumber}>{label}</th>)}</tr></thead>
          {ACCOUNT_GROUPS.map(({ name, accounts }) => {
            const isOpen = openNames.includes(name);
            return (
              <tbody key={name} role="rowgroup">
                <tr role="row" className="tl-group">
                  <th role="rowheader" scope="row"><button type="button" aria-expanded={isOpen} onClick={() => toggle(name)}><ChevronRight size={16} aria-hidden="true" />{name}</button></th>
                  <td role="cell" /><td role="cell" /><td role="cell" />
                  <td role="cell" data-number data-stacked="labelled" data-label="Transactions">{formatCount(accounts.reduce((sum, { transactions }) => sum + transactions, 0))}</td>
                  <td role="cell" data-number data-stacked="lead">{formatMoney(accounts.reduce((sum, { cents }) => sum + cents, 0))}</td>
                  <td role="cell" />
                </tr>
                {isOpen && accounts.map((account) => (
                  <tr key={account.id} role="row">
                    <th role="rowheader" scope="row" className="tl-child">{account.name}</th>
                    <td role="cell" data-stacked="labelled" data-label="Number">{account.id}</td><td role="cell">{account.type}</td>
                    <td role="cell"><FedBy ids={account.fedBy} /></td>
                    <td role="cell" data-number data-stacked="labelled" data-label="Transactions">{formatCount(account.transactions)}</td>
                    <td role="cell" data-number data-stacked="lead">{formatMoney(account.cents)}</td>
                    <td role="cell"><StatusMark status={account.status} /></td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
    </div>
  );
}

function FedBy({ ids }: { ids: string[] }) {
  if (ids.length === 0) return "No source";
  const sources = ids.map(getSource);
  return <span className="tl-source-name">{sources.map(({ id, category }) => <SourceIcon key={id} category={category} />)}{sources.length === 1 ? sources[0].name : `${sources.length} sources`}</span>;
}
