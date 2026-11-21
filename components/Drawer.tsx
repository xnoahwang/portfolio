/**
 * Right-edge drawer shell: a modal dialog over the page. Focus moves to Close; Esc and the backdrop close it.
 * While open, the page behind it is frozen, so a wheel or swipe only ever scrolls the drawer.
 */

"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Freezes page scrolling and returns the undo. html keeps scrollbar-gutter: stable, so hiding its
 * overflow does not shift the layout; the scroll position is put back if anything moved it.
 */
function lockPageScroll() {
  const root = document.documentElement;
  const y = window.scrollY;
  root.classList.add("drawer-open");
  return () => {
    root.classList.remove("drawer-open");
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
  };
}

type Props = {
  open: boolean;
  kicker: string;
  title: string;
  /** Accessible name of the dialog. */
  label: string;
  /** Accessible name of the backdrop button. */
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
};

export function Drawer({ open, kicker, title, label, closeLabel, onClose, children }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    return lockPageScroll();
  }, [open]);

  if (!open) return null;

  return (
    <div className="drawer-root">
      <button className="drawer-scrim" type="button" aria-label={closeLabel} onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={label}>
        <header className="drawer-head">
          <div>
            <p className="meta drawer-kicker">{kicker}</p>
            <h2 className="drawer-title">{title}</h2>
          </div>
          <button ref={closeRef} className="pill" type="button" onClick={onClose}>
            Close
          </button>
        </header>
        {children}
      </aside>
    </div>
  );
}
