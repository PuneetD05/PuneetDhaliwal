import Link from "next/link";
import { profile, projects } from "@/lib/data";
import { asset } from "@/lib/asset";

// Hero: name + tagline on the left, a 2×2 mosaic of project photos on the
// right (each tile links to its project). Mosaic picks live in profile.heroMosaic.
export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  const mosaic = (profile.heroMosaic || [])
    .map((m) => ({ ...m, project: projects.find((p) => p.slug === m.project) }))
    .filter((m) => m.project);

  return (
    <section id="top" className="hero">
      <div className="hero__inner">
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

        {mosaic.length > 0 && (
          <div className="hero__mosaic">
            {mosaic.map((m) => (
              <Link key={m.image} href={`/projects/${m.project.slug}`} className="hero__tile">
                <img src={asset(m.image)} alt={m.project.title} />
                <span>{m.label || m.project.title}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
