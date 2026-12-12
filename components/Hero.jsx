import { profile } from "@/lib/data";
import { asset } from "@/lib/asset";

// Hero: name + tagline on the left, a photo collage of engineering work on the
// right (decorative, not clickable). Photos are listed in profile.heroMosaic.
export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  const mosaic = profile.heroMosaic || [];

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
          <div className="hero__mosaic" aria-hidden="true">
            {mosaic.map((img) => (
              <div key={img} className="hero__tile">
                <img src={asset(img)} alt="" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
