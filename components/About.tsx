/** Intro: who I am, three proof points, how I work, and what I am looking for. */

import { profile } from "@/content/profile";
import { Rich } from "./Rich";

export function About() {
  const { about } = profile;
  return (
    <section className="band" id="about">
      <h2 className="eyebrow">About</h2>
      <p className="body lead-tight">
        <Rich parts={about.lead} />
      </p>
      <ul className="proof">
        {about.proof.map((item) => (
          <li key={item.label}>
            <span className="mono label">{item.label}</span> <Rich parts={item.text} />
          </li>
        ))}
      </ul>
      <p className="body lead-tight">{about.how}</p>
      <p className="body lead-tight seeking">
        <strong>{about.seeking}</strong>
      </p>
      <ul className="tags status">
        {about.status.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
