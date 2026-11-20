/** Short intro. The text is the master resume summary. Project videos stay on the cards. */

import { profile } from "@/content/profile";

export function About() {
  return (
    <section className="band" id="about">
      <h2 className="eyebrow">About</h2>
      <p className="body lead-tight">{profile.summary}</p>
    </section>
  );
}
