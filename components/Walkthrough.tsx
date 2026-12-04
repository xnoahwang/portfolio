/** Demo video button. Opens a centered dialog with the video when the file exists. */

"use client";

import { useRef, useState } from "react";
import { VideoModal } from "./VideoModal";

type Props = {
  title: string;
  src: string;
};

export function Walkthrough({ title, src }: Props) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={buttonRef}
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
        returnFocusRef={buttonRef}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
