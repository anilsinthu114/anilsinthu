import categories from '../../data/skills.json';
import { Section, Tags, card } from '../ui';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I work with">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category.name} className={card}>
            <h3 className="mb-4 font-semibold text-white">{category.name}</h3>
            <Tags items={category.skills} />
          </div>
        ))}
      </div>
    </Section>
  );
}
