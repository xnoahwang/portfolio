/**
 * Keyboard and scroll behavior shared by the video dialog and the real-turn drawer.
 * Those components still own their layout. This file renders nothing.
 */

"use client";

import { useEffect, useRef, type RefObject } from "react";

type DialogEntry = {
  onKey: (event: KeyboardEvent) => void;
  focusClose: () => void;
};

const stack: DialogEntry[] = [];
let locks = 0;
let savedScrollY = 0;
let listening = false;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video, [tabindex]:not([tabindex="-1"])';

function focusableIn(panel: HTMLElement): HTMLElement[] {
  return [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => el.tabIndex >= 0 && !el.hasAttribute("disabled"),
  );
}

/** Counted lock. The page stays frozen until the last dialog releases it. */
function acquireScrollLock(): () => void {
  if (locks === 0) {
    savedScrollY = window.scrollY;
    document.documentElement.classList.add("drawer-open");
  }
  locks += 1;
  return () => {
    locks -= 1;
    if (locks > 0) return;
    locks = 0;
    document.documentElement.classList.remove("drawer-open");
    if (window.scrollY !== savedScrollY) {
      window.scrollTo({ top: savedScrollY, behavior: "instant" });
    }
  };
}

function onDocumentKey(event: KeyboardEvent) {
  stack[stack.length - 1]?.onKey(event);
}

function listen() {
  if (listening) return;
  listening = true;
  document.addEventListener("keydown", onDocumentKey);
}

type DialogRefs = {
  open: boolean;
  onClose: () => void;
  /** Button that opened the dialog. Focus returns here when this dialog is the last to close. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  /** Root that contains every focusable control, including the backdrop button. */
  panelRef: RefObject<HTMLElement | null>;
  /** Focused when the dialog opens, and when a dialog above this one closes. */
  closeRef: RefObject<HTMLButtonElement | null>;
};

/**
 * Keeps the front dialog modal.
 *
 * Tab wraps inside `panelRef`. Escape calls `onClose`. The page scroll lock is
 * counted, so closing one dialog leaves the lock in place while another is open.
 * Focus moves to `closeRef` on open. When this dialog closes and another is
 * still open, focus moves to that dialog's close control. When it is the last
 * one, focus returns to `returnFocusRef`.
 *
 * Missing refs are skipped. A panel with no focusable controls swallows Tab.
 */
export function useDialog({ open, onClose, returnFocusRef, panelRef, closeRef }: DialogRefs): void {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    listen();
    const release = acquireScrollLock();
    const entry: DialogEntry = {
      focusClose: () => closeRef.current?.focus(),
      onKey: (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onCloseRef.current();
          return;
        }
        if (event.key !== "Tab") return;
        const panel = panelRef.current;
        if (!panel) return;
        const items = focusableIn(panel);
        if (items.length === 0) {
          event.preventDefault();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        const outside = !(active instanceof Node) || !panel.contains(active);
        if (event.shiftKey) {
          if (outside || active === first) {
            event.preventDefault();
            last.focus();
          }
        } else if (outside || active === last) {
          event.preventDefault();
          first.focus();
        }
      },
    };
    stack.push(entry);
    entry.focusClose();
    return () => {
      const index = stack.lastIndexOf(entry);
      if (index >= 0) stack.splice(index, 1);
      release();
      const front = stack[stack.length - 1];
      if (front) front.focusClose();
      else returnFocusRef.current?.focus();
    };
  }, [open, closeRef, panelRef, returnFocusRef]);
}
