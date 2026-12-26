import data from '../../data/aboutData.json';
import { Section, card } from '../ui';

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="grid gap-4 lg:grid-cols-2">
        {data.education.map((edu) => (
          <article key={edu.degree} className={card}>
            <p className="text-sm font-semibold text-emerald-300">{edu.year}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{edu.degree}</h3>
            <p className="text-slate-300">{edu.institution}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-400 marker:text-slate-600">
              {edu.achievements.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="mt-10 font-semibold text-white">Interests</h3>
      <p className="mt-2 text-slate-400">{data.hobbies.join(' · ')}</p>
    </Section>
  );
}
