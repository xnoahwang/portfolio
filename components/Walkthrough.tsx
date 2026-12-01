/** Demo video button. Opens a centered dialog with the video when the file exists. */

"use client";

import { useState } from "react";
import { VideoModal } from "./VideoModal";

type Props = {
  title: string;
  src: string;
};

export function Walkthrough({ title, src }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="pill"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Demo video: ${title}`}
        onClick={() => setOpen(true)}
      >
        Demo video
      </button>
      <VideoModal
        open={open}
        title={title}
        src={src}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
