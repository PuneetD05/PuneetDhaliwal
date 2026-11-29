import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section__head">
        <span className="section__num">05</span>
        <h2 className="section__title">Toolkit</h2>
      </div>

      <dl className="toolkit">
        {skills.map((group) => (
          <div key={group.category} className="toolkit__row">
            <dt>{group.category}</dt>
            <dd>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
