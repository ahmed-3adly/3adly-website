import type { ReactNode } from "react";

import { TRANSACTIONS } from "../data";
import { DataTable } from "../DataTable";
import { formatMoney } from "../money";
import { StatusMark, type Status } from "../StatusMark";

const ENTRIES = TRANSACTIONS.filter(({ counterAccount }) => counterAccount !== "Not set").slice(0, 5).flatMap(({ id, date, account, counterAccount, type, netCents, feeCents, feeAccount }) => [
  { id: `${id}-1`, date, account, debit: type === "Debit" ? netCents : 0, credit: type === "Credit" ? netCents : 0 },
  ...(feeAccount ? [{ id: `${id}-2`, date, account: feeAccount, debit: feeCents, credit: 0 }] : []),
  { id: `${id}-3`, date, account: counterAccount, debit: type === "Credit" ? netCents : 0, credit: type === "Debit" ? netCents + feeCents : 0 },
]);
const API_KEYS: { name: string; key: string; created: string; used: string; status: Status }[] = [
  { name: "Accounting system", key: "tl_live_••••7c21", created: "2 Oct", used: "1 hour ago", status: "active" },
  { name: "Warehouse test", key: "tl_test_••••90ab", created: "18 Nov", used: "Never", status: "inactive" },
];
const USERS: { name: string; role: string; access: string; status: Status }[] = [
  { name: "Lina Haddad", role: "Finance lead", access: "Approve and edit rules", status: "active" },
  { name: "Omar Nabil", role: "Accountant", access: "Review and approve", status: "active" },
  { name: "Sara Klein", role: "Auditor", access: "Read only", status: "invited" },
];
const AUDIT = [
  { time: "16 Dec, 09:41", person: "Lina Haddad", action: "Approved a match", target: "SB-1212" },
  { time: "16 Dec, 09:12", person: "Omar Nabil", action: "Rejected a match", target: "txn_4e08b3" },
  { time: "16 Dec, 06:00", person: "System", action: "Finished a run", target: "run_e5gf42" },
  { time: "15 Dec, 17:02", person: "Omar Nabil", action: "Created a reconciliation", target: "Invoices : Euro account" },
  { time: "15 Dec, 16:30", person: "Lina Haddad", action: "Changed a rule", target: "Known fee, 2.9% to 3%" },
];

const Wrap = ({ children }: { children: ReactNode }) => <div className="tl-sheet">{children}</div>;

export function EntriesView() {
  return <Wrap><DataTable caption="Entries" rows={ENTRIES} getKey={({ id }) => id} columns={[
    { label: "Account", render: ({ account }) => account },
    { label: "Date", render: ({ date }) => date },
    { label: "Entry", stacked: "labelled", render: ({ id }) => <code>{id}</code> },
    { label: "Debit", isNumber: true, stacked: "labelled", render: ({ debit }) => debit > 0 && formatMoney(debit) },
    { label: "Credit", isNumber: true, stacked: "labelled", render: ({ credit }) => credit > 0 && formatMoney(credit) },
  ]} /></Wrap>;
}

export function ApiKeysView() {
  return <Wrap><DataTable caption="API keys" rows={API_KEYS} getKey={({ key }) => key} columns={[
    { label: "Name", render: ({ name }) => name },
    { label: "Key", render: ({ key }) => <code>{key}</code> },
    { label: "Created", stacked: "labelled", render: ({ created }) => created },
    { label: "Last used", stacked: "labelled", render: ({ used }) => used },
    { label: "Status", render: ({ status }) => <StatusMark status={status} /> },
  ]} /></Wrap>;
}

export function UsersView() {
  return <Wrap><DataTable caption="Users" rows={USERS} getKey={({ name }) => name} columns={[
    { label: "Name", render: ({ name }) => name },
    { label: "Role", stacked: "lead", render: ({ role }) => role },
    { label: "Can", stacked: "labelled", render: ({ access }) => access },
    { label: "Status", render: ({ status }) => <StatusMark status={status} /> },
  ]} /></Wrap>;
}

export function AuditView() {
  return <Wrap><DataTable caption="Audit log" rows={AUDIT} getKey={({ time, person }) => time + person} columns={[
    { label: "Action", render: ({ action }) => action },
    { label: "On", stacked: "labelled", render: ({ target }) => <code>{target}</code> },
    { label: "By", stacked: "labelled", render: ({ person }) => person },
    { label: "Time", render: ({ time }) => time },
  ]} /></Wrap>;
}
