import { FaAward } from 'react-icons/fa';
import certifications from '../../data/certifications.json';
import { Section, ExternalLink } from '../ui';

export default function Recognition() {
  return (
    <Section id="recognition" eyebrow="Recognition" title="Awards and certificates">
      <ul className="divide-y divide-white/10 rounded-2xl border border-amber-300/20 bg-amber-300/5">
        {certifications.map((cert) => (
          <li key={cert.name} className="flex gap-4 p-6">
            <FaAward aria-hidden="true" size={28} className="mt-1 shrink-0 text-amber-300" />
            <div>
              <h3 className="text-lg font-semibold text-white">{cert.name}</h3>
              <p className="text-sm text-amber-200">{cert.issuer} · {cert.date}</p>
              <p className="mt-2 leading-relaxed text-slate-400">{cert.description}</p>
              {cert.link && (
                <ExternalLink href={cert.link} className="mt-2 inline-block text-sm font-medium text-slate-200 underline underline-offset-4 hover:text-white">
                  View certificate
                </ExternalLink>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
