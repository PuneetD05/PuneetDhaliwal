import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="top" className="hero">
      {profile.heroImage && (
        <img className="hero__bg" src={asset(profile.heroImage)} alt="" />
      )}
      <div className="hero__shade" />

      <div className="hero__content">
        <p className="eyebrow">Mechanical Engineering · University of Toronto</p>
        <h1 className="hero__name">
          {first}
          <br />
          {rest.join(" ")}
        </h1>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <a href="#experience" className="btn btn--primary">
            See my work
          </a>
          {profile.resumeUrl && (
            <a
              href={asset(profile.resumeUrl)}
              className="btn btn--ghost"
              target="_blank"
              rel="noreferrer"
            >
              Résumé ↗
            </a>
          )}
        </div>
      </div>

      {profile.heroStats?.length > 0 && (
        <dl className="hero__stats">
          {profile.heroStats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
