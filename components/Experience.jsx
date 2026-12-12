import Link from "next/link";
import { experience, projects } from "@/lib/data";
import { asset } from "@/lib/asset";

// One "Experience" section: project/design-team tiles first (the visual,
// clickable part), then a compact one-line-per-role list underneath.

function Tile({ project, index }) {
  const cover = project.images?.[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`tile ${index === 0 ? "tile--big" : ""}`}
    >
      {cover && <img className="tile__img" src={asset(cover)} alt={project.title} loading="lazy" />}
      {!cover && project.logo && (
        <img className="tile__logo" src={asset(project.logo)} alt="" loading="lazy" />
      )}
      <div className="tile__shade" />

      <span className="tile__num">{String(index + 1).padStart(2, "0")}</span>
      {project.videoFile && <span className="tile__badge">▶ Video</span>}

      <div className="tile__info">
        <h3>{project.title}</h3>
        <p className="tile__tagline">{project.tagline}</p>
        {project.stats?.length > 0 && (
          <p className="tile__stats">
            {project.stats
              .slice(0, index === 0 ? 3 : 2)
              .map((s) => `${s.value} ${s.label}`)
              .join("  ·  ")}
          </p>
        )}
        <span className="tile__cta">View project →</span>
      </div>
    </Link>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__head">
        <span className="section__num">02</span>
        <h2 className="section__title">Experience</h2>
      </div>

      <div className="tiles">
        {projects.filter((p) => p.grid !== false).map((p, i) => (
          <Tile key={p.slug} project={p} index={i} />
        ))}
      </div>

      <h3 className="roles__title">Roles</h3>
      <ul className="roles">
        {experience.map((job) => {
          const inner = (
            <>
              <span className="roles__period">{job.period}</span>
              <span className="roles__main">
                <strong>{job.role}</strong>
                <span className="roles__org">{job.org}</span>
              </span>
              <span className="roles__loc">{job.location}</span>
              <span className="roles__go">{job.project ? "View →" : ""}</span>
            </>
          );
          return (
            <li key={job.org}>
              {job.project ? (
                <Link href={`/projects/${job.project}`} className="roles__row roles__row--link">
                  {inner}
                </Link>
              ) : (
                <div className="roles__row">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
