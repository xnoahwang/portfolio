/** Right-edge project walkthrough drawer. Opens over the page. It does not navigate. */

"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  open: boolean;
  title: string;
  src: string;
  /** False when the video file was not in public/ at build time. */
  hasVideo: boolean;
  transcript: string;
  onClose: () => void;
};

export function WalkthroughDrawer({ open, title, src, hasVideo, transcript, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [failed, setFailed] = useState(false);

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

  if (!open) return null;

  const playable = hasVideo && !failed;

  return (
    <div className="drawer-root">
      <button
        className="drawer-scrim"
        type="button"
        aria-label="Close walkthrough"
        onClick={onClose}
      />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={`Project walkthrough: ${title}`}
      >
        <header className="drawer-head">
          <div>
            <p className="eyebrow drawer-kicker">Project walkthrough</p>
            <h2 className="drawer-title">{title}</h2>
          </div>
          <button ref={closeRef} className="pill" type="button" onClick={onClose}>
            Close
          </button>
        </header>
        {playable ? (
          <video
            className="drawer-video"
            controls
            preload="metadata"
            src={src}
            onError={() => setFailed(true)}
          >
            <track kind="descriptions" label="Transcript is below the player" />
          </video>
        ) : (
          <div className="drawer-placeholder" role="img" aria-label="Walkthrough coming soon">
            <span className="mono">Walkthrough coming soon</span>
          </div>
        )}
        <h3 className="eyebrow">Transcript</h3>
        <p className="body">{transcript}</p>
      </aside>
    </div>
  );
}
