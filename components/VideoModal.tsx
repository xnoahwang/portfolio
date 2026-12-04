/** Centered video dialog. Tab stays inside. Esc and the backdrop close it, and the page behind it is frozen. */

"use client";

import { useRef, type RefObject } from "react";
import { useDialog } from "./useDialog";

type Props = {
  open: boolean;
  title: string;
  src: string;
  onClose: () => void;
  /** Button that opened the dialog. Focus returns here after close. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

export function VideoModal({ open, title, src, onClose, returnFocusRef }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useDialog({ open, onClose, returnFocusRef, panelRef: rootRef, closeRef });

  if (!open) return null;

  return (
    <div className="video-modal-root" ref={rootRef}>
      <button className="video-modal-scrim" type="button" aria-label="Close video" onClick={onClose} />
      <div className="video-modal" role="dialog" aria-modal="true" aria-label={`Demo video: ${title}`}>
        <header className="video-modal-head">
          <h2 className="video-modal-title">{title}</h2>
          <button ref={closeRef} className="pill" type="button" onClick={onClose}>
            Close
          </button>
        </header>
        <video className="video-modal-player" controls preload="metadata" src={src} />
      </div>
    </div>
  );
}
