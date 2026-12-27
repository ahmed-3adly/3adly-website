"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const LABELS = { idle: "Copy email address", copied: "Copied", failed: "Couldn’t copy the address" };

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof LABELS>("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full border border-border-strong font-semibold text-fg-primary hover:bg-bg-surface transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
      {status === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{LABELS[status]}</span>
    </button>
  );
}
