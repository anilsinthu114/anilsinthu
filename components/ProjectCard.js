import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Tags, ExternalLink, card } from './ui';

const linkClass = 'inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300';

export default function ProjectCard({ title, description, techStack, link, liveLink }) {
  return (
    <article className={`${card} flex flex-col transition-colors hover:border-white/25`}>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 flex-grow leading-relaxed text-slate-400">{description}</p>
      <div className="mt-5"><Tags items={techStack} /></div>
      {(link || liveLink) && (
        <div className="mt-5 flex gap-5 border-t border-white/10 pt-4">
          {liveLink && (
            <ExternalLink href={liveLink} className={linkClass}>
              <FaExternalLinkAlt aria-hidden="true" size={12} /> Visit
            </ExternalLink>
          )}
          {link && (
            <ExternalLink href={link} className={linkClass}>
              <FaGithub aria-hidden="true" /> Code
            </ExternalLink>
          )}
        </div>
      )}
    </article>
  );
}
