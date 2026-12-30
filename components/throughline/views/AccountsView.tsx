"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { ACCOUNT_GROUPS, BALANCE_DATE } from "../data";
import { formatCount, formatMoney } from "../money";
import { getSource } from "../network";
import { SourceIcon } from "../SourceIcon";
import { StatusMark } from "../StatusMark";

const ALL_NAMES = ACCOUNT_GROUPS.map(({ name }) => name);

export function AccountsView() {
  const [openNames, setOpenNames] = useState(ALL_NAMES);
  const toggle = (name: string) => setOpenNames(openNames.includes(name) ? openNames.filter((other) => other !== name) : [...openNames, name]);

  return (
    <div className="tl-sheet">
      <div className="tl-toolbar"><p>Starting balances count from <b>{BALANCE_DATE}</b>. Older transactions are imported, but not posted.</p></div>
      <div className="tl-table" tabIndex={0} role="region" aria-label="Accounts">
        <table>
          <thead><tr><th scope="col">Account</th><th scope="col">Number</th><th scope="col">Type</th><th scope="col">Fed by</th><th scope="col" data-number>Transactions</th><th scope="col" data-number>Balance</th><th scope="col">Status</th></tr></thead>
          {ACCOUNT_GROUPS.map(({ name, accounts }) => {
            const isOpen = openNames.includes(name);
            return (
              <tbody key={name}>
                <tr className="tl-group">
                  <th scope="row"><button type="button" aria-expanded={isOpen} onClick={() => toggle(name)}><ChevronRight size={16} aria-hidden="true" />{name}</button></th>
                  <td /><td /><td />
                  <td data-number>{formatCount(accounts.reduce((sum, { transactions }) => sum + transactions, 0))}</td>
                  <td data-number>{formatMoney(accounts.reduce((sum, { cents }) => sum + cents, 0))}</td>
                  <td />
                </tr>
                {isOpen && accounts.map((account) => (
                  <tr key={account.id}>
                    <th scope="row" className="tl-child">{account.name}</th>
                    <td>{account.id}</td><td>{account.type}</td>
                    <td><FedBy ids={account.fedBy} /></td>
                    <td data-number>{formatCount(account.transactions)}</td>
                    <td data-number>{formatMoney(account.cents)}</td>
                    <td><StatusMark status={account.status} /></td>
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
