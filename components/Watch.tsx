/** Watch control. Opens the side drawer for one local video file. */

"use client";

import { useState } from "react";
import { VideoDrawer } from "./VideoDrawer";

type Props = {
  label: string;
  title: string;
  src: string;
  transcript: string;
};

export function Watch({ label, title, src, transcript }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="pill" type="button" onClick={() => setOpen(true)}>
        {label}
      </button>
      <VideoDrawer
        open={open}
        title={title}
        src={src}
        transcript={transcript}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
