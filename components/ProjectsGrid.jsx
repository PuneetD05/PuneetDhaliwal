import Link from "next/link";
import { projects } from "@/lib/data";
import { asset } from "@/lib/asset";

function Tile({ project, index }) {
  const cover = project.images?.[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`tile ${index === 0 ? "tile--big" : ""}`}
    >
      {cover && <img className="tile__img" src={asset(cover)} alt={project.title} loading="lazy" />}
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

export default function ProjectsGrid() {
  return (
    <section id="projects" className="section">
      <div className="section__head">
        <span className="section__num">03</span>
        <h2 className="section__title">Projects</h2>
      </div>

      <div className="tiles">
        {projects.map((p, i) => (
          <Tile key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
