import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="section__head">
        <span className="section__num">06</span>
        <h2 className="section__title">Contact</h2>
      </div>

      <h3 className="contact__big">Let&apos;s build something.</h3>
      <p className="contact__lead">
        I&apos;m looking for mechanical engineering co-op and internship roles. If
        you&apos;re hiring, collaborating, or just want to talk shop, reach out.
      </p>

      <a href={`mailto:${profile.email}`} className="contact__email">
        {profile.email} →
      </a>

      <ul className="contact__links">
        <li>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </li>
        {profile.resumeUrl && (
          <li>
            <a href={asset(profile.resumeUrl)} target="_blank" rel="noreferrer">Résumé ↗</a>
          </li>
        )}
        <li>
          <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </li>
        {profile.phone && (
          <li>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </li>
        )}
      </ul>
    </section>
  );
}
