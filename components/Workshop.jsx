import { workshop } from "@/lib/data";
import { asset } from "@/lib/asset";

// "Made by hand" — a strip of real shop / build photos.
export default function Workshop() {
  if (!workshop?.length) return null;

  return (
    <section id="workshop" className="section">
      <div className="section__head">
        <span className="section__num">04</span>
        <h2 className="section__title">Made by hand</h2>
      </div>

      <div className="shop">
        {workshop.map((w) => (
          <figure key={w.image} className="shop__item">
            <img src={asset(w.image)} alt={w.caption} loading="lazy" />
            <figcaption>{w.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
