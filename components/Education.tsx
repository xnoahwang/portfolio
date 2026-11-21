/** Diploma and languages. */

import Image from "next/image";
import { profile } from "@/content/profile";
import diploma from "@/assets/diploma.png";

export function Education() {
  return (
    <section className="band" id="education">
      <h2 className="eyebrow">Education</h2>
      <div className="resume">
        <div className="card">
          <p className="meta">Diploma</p>
          <h3>{profile.education.credential}</h3>
          <p className="body">{profile.education.school}</p>
          <p className="body">
            {profile.education.dates} · {profile.education.gpa}
          </p>
          <Image className="shot" src={diploma} alt="SAIT Software Development diploma" />
        </div>
        <div className="card">
          <p className="meta">Languages</p>
          <ul className="plain">
            {profile.languages.map((language) => (
              <li key={language.name}>
                <span>{language.name}</span>
                <span className="mono">{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
