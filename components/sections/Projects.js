import { useState } from 'react';
import projects from '../../data/projects.json';
import ProjectCard from '../ProjectCard';
import { Section } from '../ui';

const filters = [
  { id: 'university', label: 'University platforms' },
  { id: 'other', label: 'Academic & personal' },
];

export default function Projects() {
  const [filter, setFilter] = useState(filters[0].id);

  return (
    <Section id="projects" eyebrow="Projects" title="What I have built" intro="University websites and services are institutional work. These are the ones I have developed or supported.">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${filter === id ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300' : 'border-white/10 text-slate-300 hover:bg-white/5'}`}
          >
            {label} ({projects.filter((p) => p.group === id).length})
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.filter((p) => p.group === filter).map((project) => <ProjectCard key={project.title} {...project} />)}
      </div>
    </Section>
  );
}
