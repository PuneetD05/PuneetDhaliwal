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
  if (!project) return { title: "Project · Puneet Dhaliwal" };
  // Each project gets its own link preview (LinkedIn etc.): public/og/<slug>.jpg, 1200×627.
  const site = "https://puneetd05.github.io/PuneetDhaliwal/";
  const url = `${site}projects/${project.slug}/`;
  const image = `${site}og/${project.slug}.jpg`;
  const title = `${project.title} · Puneet Dhaliwal`;
  return {
    title,
    description: project.tagline,
    openGraph: { type: "article", url, siteName: "Puneet Dhaliwal", title, description: project.tagline, images: [{ url: image, width: 1200, height: 627, alt: project.title }] },
    twitter: { card: "summary_large_image", title, description: project.tagline, images: [image] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const images = project.images || [];
  const story = project.story || [];
  // Gallery = whatever isn't already the banner or paired with story text.
  const used = new Set([images[0], ...story.map((s) => s.image)]);
  const extras = images.filter((img) => !used.has(img));
  // Numbering + "next project" only walk the projects shown as tiles.
  const listed = projects.filter((p) => p.grid !== false);
  const idx = listed.findIndex((p) => p.slug === slug);
  const next = listed[(idx + 1) % listed.length];

  return (
    <article className="pp">
      {/* ── Banner: cover photo with the title over it ── */}
      <header className={`pp__banner ${images[0] ? "" : "pp__banner--plain"}`}>
        {images[0] && <img className="pp__banner-img" src={asset(images[0])} alt="" />}
        <div className="pp__banner-shade" />
        <div className="pp__banner-text">
          <Link href="/#experience" className="pp__back">
            ← All projects
          </Link>
          {project.logo && (
            <img className="pp__banner-logo" src={asset(project.logo)} alt="" />
          )}
          <p className="eyebrow">
            {project.kind || `Project ${String(idx + 1).padStart(2, "0")}`} · {project.period}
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

        {/* ── What / How / Result: the 10-second read ── */}
        {project.summary && (
          <div className="whr">
            {[
              ["What", project.summary.what],
              ["How", project.summary.how],
              ["Result", project.summary.result],
            ].map(([k, v]) => (
              <div key={k} className={`whr__cell ${k === "Result" ? "whr__cell--result" : ""}`}>
                <h2>{k}</h2>
                <p>{v}</p>
              </div>
            ))}
          </div>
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

        {/* ── Story: each step paired with the image that shows it ── */}
        {story.length > 0 && (
          <section className="pp__section">
            <h2 className="pp__h">How it came together</h2>
            <div className="story">
              {story.map((s, i) => (
                <div className="story__row" key={s.image}>
                  <a className="story__img" href={asset(s.image)} target="_blank" rel="noreferrer">
                    <img src={asset(s.image)} alt={s.title} loading="lazy" />
                  </a>
                  <div className="story__text">
                    <p className="story__label">
                      {String(i + 1).padStart(2, "0")} · {s.label}
                    </p>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.videoFile && (
          <section className="pp__section">
            <h2 className="pp__h">Demo</h2>
            <video src={asset(project.videoFile)} controls preload="metadata" playsInline />
          </section>
        )}

        {extras.length > 0 && (
          <section className="pp__section">
            <h2 className="pp__h">{story.length > 0 ? "More photos" : "Gallery"}</h2>
            <div className={`pp__gallery ${story.length > 0 ? "pp__gallery--small" : ""}`}>
              {extras.map((img) => (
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
