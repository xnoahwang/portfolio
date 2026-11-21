/** Walkthrough button. Opens the side drawer: the video when it exists, otherwise a placeholder, plus the transcript. */

"use client";

import { useState } from "react";
import { WalkthroughDrawer } from "./WalkthroughDrawer";

type Props = {
  title: string;
  src: string;
  hasVideo: boolean;
  transcript: string;
};

export function Walkthrough({ title, src, hasVideo, transcript }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="pill"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Walkthrough: ${title}`}
        onClick={() => setOpen(true)}
      >
        Walkthrough
      </button>
      <WalkthroughDrawer
        open={open}
        title={title}
        src={src}
        hasVideo={hasVideo}
        transcript={transcript}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
