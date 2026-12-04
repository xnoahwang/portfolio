/**
 * Right-edge drawer shell: a modal dialog over the page.
 * Tab stays inside. Focus moves to Close; Esc and the backdrop close it.
 * While open, the page behind it is frozen, so a wheel or swipe only ever scrolls the drawer.
 */

"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { useDialog } from "./useDialog";

type Props = {
  open: boolean;
  kicker: string;
  title: string;
  /** Accessible name of the dialog. */
  label: string;
  /** Accessible name of the backdrop button. */
  closeLabel: string;
  onClose: () => void;
  /** Button that opened the drawer. Focus returns here after close. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  children: ReactNode;
};

export function Drawer({ open, kicker, title, label, closeLabel, onClose, returnFocusRef, children }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useDialog({ open, onClose, returnFocusRef, panelRef: rootRef, closeRef });

  if (!open) return null;

  return (
    <div className="drawer-root" ref={rootRef}>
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
