/** Project walkthrough drawer: the video when it exists, otherwise a placeholder, plus the transcript. */

"use client";

import { useState } from "react";
import { Drawer } from "./Drawer";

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
  const [failed, setFailed] = useState(false);
  const playable = hasVideo && !failed;

  return (
    <Drawer
      open={open}
      kicker="Project walkthrough"
      title={title}
      label={`Project walkthrough: ${title}`}
      closeLabel="Close walkthrough"
      onClose={onClose}
    >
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
      <h3 className="label">Transcript</h3>
      <p className="body">{transcript}</p>
    </Drawer>
  );
}
