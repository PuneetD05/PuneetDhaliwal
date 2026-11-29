import { about, education, profile } from "@/lib/data";
import { asset } from "@/lib/asset";

export default function About() {
  const rows = [
    ["Degree", education.degree],
    ["School", education.school],
    ["Years", education.detail],
    ["Honours", education.honours],
    ["Coursework", education.courses],
    ["Certified", education.certifications],
    ["Based in", profile.location],
  ].filter(([, v]) => v);

  return (
    <section id="about" className="section">
      <div className="section__head">
        <span className="section__num">01</span>
        <h2 className="section__title">About</h2>
      </div>

      <div className="about">
        {profile.photo && (
          <figure className="about__photo">
            <img src={asset(profile.photo)} alt={profile.name} />
          </figure>
        )}

        <div className="about__text">
          {about.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <aside className="spec">
          <h3 className="spec__title">Education</h3>
          <dl>
            {rows.map(([k, v]) => (
              <div key={k} className="spec__row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
