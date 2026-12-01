/** Centered video dialog. Esc and the backdrop close it. The page behind it is frozen. */

"use client";

import { useEffect, useRef } from "react";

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
  title: string;
  src: string;
  onClose: () => void;
};

export function VideoModal({ open, title, src, onClose }: Props) {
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
    <div className="video-modal-root">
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
