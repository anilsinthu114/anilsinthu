import profile from '../../data/profile.json';

const { featured } = profile;
import { Section, Tags, ExternalLink, card, primaryButton, secondaryButton } from '../ui';

export default function Featured() {
  return (
    <Section id="featured" eyebrow="Featured work" title={featured.title} intro={featured.role}>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={card}>
          <h3 className="font-semibold text-white">Problem</h3>
          <p className="mt-3 leading-relaxed text-slate-400">{featured.problem}</p>
        </div>
        <div className={card}>
          <h3 className="font-semibold text-white">Solution</h3>
          <p className="mt-3 leading-relaxed text-slate-400">{featured.solution}</p>
        </div>
        <div className={card}>
          <h3 className="font-semibold text-white">What I built</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400 marker:text-emerald-400">
            {featured.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
      <p className="mt-6 text-sm font-medium text-emerald-300">{featured.status}</p>
      <div className="mt-4"><Tags items={featured.techStack} /></div>
      <div className="mt-6 flex flex-wrap gap-3">
        <ExternalLink href={featured.url} className={primaryButton}>Visit portal</ExternalLink>
        <ExternalLink href={featured.repo} className={secondaryButton}>Source code</ExternalLink>
      </div>
    </Section>
  );
}
