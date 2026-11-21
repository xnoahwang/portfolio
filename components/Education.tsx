/** Diploma, languages, LinkedIn, and the full-resume download. */

import Image from "next/image";
import { profile } from "@/content/profile";
import diploma from "@/assets/diploma.png";

export function Education() {
  return (
    <section className="band" id="education">
      <h2 className="eyebrow">Education</h2>
      <div className="resume">
        <div className="card">
          <p className="eyebrow">Diploma</p>
          <h3>{profile.education.credential}</h3>
          <p className="body">{profile.education.school}</p>
          <p className="body">
            {profile.education.dates} · {profile.education.gpa}
          </p>
          <Image className="shot" src={diploma} alt="Diploma scan" />
        </div>
        <div className="card">
          <p className="eyebrow">Languages</p>
          <ul className="plain">
            {profile.languages.map((language) => (
              <li key={language.name}>
                <span>{language.name}</span>
                <span className="mono">{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="row">
          <a className="pill" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a
            className="pill"
            href={profile.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            Download full resume
          </a>
        </div>
      </div>
    </section>
  );
}
