import { type ReactNode, useEffect, useRef } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";

interface CheckoutSectionProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  isMissing?: boolean;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

/** One answer per line. The line opens only when the shopper wants to change it. */
export function CheckoutSection({ icon: Icon, label, value, isMissing = false, isOpen, onToggle, children }: CheckoutSectionProps) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const list = section.current?.closest(".g-scroll");
    if (!isOpen || !list || !section.current) return;
    // scrollIntoView would also move the web page around the phone.
    const hidden = section.current.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
    if (hidden > 0) list.scrollBy({ top: hidden, behavior: "smooth" });
  }, [isOpen]);

  return (
    <section className="g-step" ref={section}>
      <button type="button" className="g-step-head" aria-expanded={isOpen} onClick={onToggle}>
        <Icon size={20} aria-hidden="true" />
        <span><small>{label}</small><strong data-missing={isMissing}>{value}</strong></span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {isOpen && <div className="g-step-body">{children}</div>}
    </section>
  );
}
