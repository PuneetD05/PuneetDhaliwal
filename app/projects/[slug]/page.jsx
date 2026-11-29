import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/data";
import { asset } from "@/lib/asset";

// Pre-render a page for every project at build time.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} · Puneet Dhaliwal` : "Project · Puneet Dhaliwal",
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const images = project.images || [];
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="pp">
      {/* ── Banner: cover photo with the title over it ── */}
      <header className={`pp__banner ${images[0] ? "" : "pp__banner--plain"}`}>
        {images[0] && <img className="pp__banner-img" src={asset(images[0])} alt="" />}
        <div className="pp__banner-shade" />
        <div className="pp__banner-text">
          <Link href="/#projects" className="pp__back">
            ← All projects
          </Link>
          <p className="eyebrow">
            Project {String(idx + 1).padStart(2, "0")} · {project.period}
          </p>
          <h1>{project.title}</h1>
          <p className="pp__tagline">{project.tagline}</p>
        </div>
      </header>

      <div className="pp__body">
        {/* ── By the numbers ── */}
        {project.stats?.length > 0 && (
          <dl className="pp__stats">
            {project.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="pp__grid">
          <section className="pp__overview">
            <h2 className="pp__h">Overview</h2>
            {project.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </section>

          <aside className="pp__side">
            <div className="spec">
              <h3 className="spec__title">What I did</h3>
              <ul className="pp__highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="spec">
              <h3 className="spec__title">Tools &amp; skills</h3>
              <ul className="pp__tags">
                {project.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {project.videoFile && (
          <section className="pp__section">
            <h2 className="pp__h">Demo</h2>
            <video src={asset(project.videoFile)} controls preload="metadata" playsInline />
          </section>
        )}

        {images.length > 1 && (
          <section className="pp__section">
            <h2 className="pp__h">Gallery</h2>
            <div className="pp__gallery">
              {images.slice(1).map((img) => (
                <a key={img} href={asset(img)} target="_blank" rel="noreferrer">
                  <img src={asset(img)} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        )}

        {(project.report || project.link || project.repo) && (
          <div className="pp__links">
            {project.report && (
              <a href={asset(project.report)} className="btn btn--primary" target="_blank" rel="noreferrer">
                Read the full report ↗
              </a>
            )}
            {project.link && (
              <a href={asset(project.link)} className="btn btn--ghost" target="_blank" rel="noreferrer">
                Live ↗
              </a>
            )}
            {project.repo && (
              <a href={asset(project.repo)} className="btn btn--ghost" target="_blank" rel="noreferrer">
                Code ↗
              </a>
            )}
          </div>
        )}

        <Link href={`/projects/${next.slug}`} className="pp__next">
          <span>Next project</span>
          <strong>{next.title} →</strong>
        </Link>
      </div>
    </article>
  );
}
