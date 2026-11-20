/** Diploma, languages, LinkedIn, and the full-resume download. */

import { profile } from "@/content/profile";
import { MediaSlot } from "./MediaSlot";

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
          <MediaSlot src={profile.diplomaImage} alt="Diploma scan" label="Diploma scan" />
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
          <a className="pill" href={profile.linkedin}>
            LinkedIn
          </a>
          <a className="pill" href={profile.resumePdf} download>
            Download full resume
          </a>
        </div>
      </div>
    </section>
  );
}
