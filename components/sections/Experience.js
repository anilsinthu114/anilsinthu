import experiences from '../../data/experiences.json';
import { Section, card } from '../ui';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Work experience">
      <ol className="ml-2 border-l border-white/15">
        {experiences.map((job) => {
          const current = job.period.endsWith('Present');
          return (
            <li key={job.period + job.title} className="relative pb-8 pl-6 last:pb-0 sm:pl-10">
              <span
                aria-hidden="true"
                className={`absolute -left-[9px] top-6 h-4 w-4 rounded-full border-2 border-emerald-400 ${current ? 'bg-emerald-400 ring-4 ring-emerald-400/20' : 'bg-slate-950'}`}
              />
              <div className={card}>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                  <span className="font-semibold text-emerald-300">{job.period}</span>
                  <span>{job.location}</span>
                  {current && <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">Current</span>}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">{job.title}</h3>
                <p className="text-slate-300">{job.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-400 marker:text-slate-600">
                  {job.achievements.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
