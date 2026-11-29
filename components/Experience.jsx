import { experience } from "@/lib/data";
import { asset } from "@/lib/asset";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__head">
        <span className="section__num">02</span>
        <h2 className="section__title">Experience</h2>
      </div>

      <div className="jobs">
        {experience.map((job, i) => (
          <article key={i} className={`job ${job.image ? "job--img" : ""}`}>
            <div className="job__meta">
              <span className="job__period">{job.period}</span>
              {job.location && <span className="job__loc">{job.location}</span>}
            </div>

            <div className="job__body">
              <h3>{job.role}</h3>
              <p className="job__org">{job.org}</p>
              <ul>
                {job.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </div>

            {job.image && (
              <figure className="job__img">
                <img src={asset(job.image)} alt={`${job.role} — ${job.org}`} loading="lazy" />
              </figure>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
