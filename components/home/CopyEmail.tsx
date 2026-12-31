"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CopyStatus = "idle" | "copied" | "failed";

export function CopyEmail({ email, labels }: { email: string; labels: Record<CopyStatus, string> }) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const Icon = status === "copied" ? Check : Copy;
  return (
    <button type="button" onClick={handleCopy} className="hm-button" data-quiet>
      <Icon size={18} aria-hidden="true" />
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
