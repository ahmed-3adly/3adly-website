import { type ReactNode, useEffect, useRef } from "react";
import { X } from "lucide-react";

interface SheetProps {
  title: string;
  /** Pictures on the page start with an open sheet, which must not take the focus. */
  shouldFocus: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Sheet({ title, shouldFocus, onClose, children }: SheetProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (shouldFocus) heading.current?.focus({ preventScroll: true });
  }, [shouldFocus]);

  return (
    <div className="cp-sheet-wrap">
      <button type="button" className="cp-shade" aria-label="Close" tabIndex={-1} onClick={onClose} />
      <section className="cp-sheet" role="dialog" aria-label={title} onKeyDown={(event) => event.key === "Escape" && onClose()}>
        <header><h4 ref={heading} tabIndex={-1}>{title}</h4><button type="button" className="cp-round" aria-label="Close" onClick={onClose}><X size={18} aria-hidden="true" /></button></header>
        {children}
      </section>
    </div>
  );
}
