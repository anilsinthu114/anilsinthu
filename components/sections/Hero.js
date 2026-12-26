import Image from 'next/image';
import profile from '../../data/profile.json';
import rolesData from '../../data/roles.json';
import { ExternalLink, primaryButton, secondaryButton } from '../ui';

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24 py-12 sm:py-20">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          {profile.availability && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              {profile.availability}
            </p>
          )}
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-medium text-slate-200">{profile.title}</p>
          <p className="text-slate-400">{profile.organisation}</p>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">{profile.summary}</p>
          <p className="mt-4 text-sm text-slate-400">{rolesData.roles.join(' · ')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={primaryButton}>View my work</a>
            <ExternalLink href={profile.resume} className={secondaryButton}>Resume</ExternalLink>
            <a href="#contact" className={secondaryButton}>Contact</a>
          </div>
        </div>
        <Image
          src="/images/profile_sa.jpg"
          alt="Portrait of Anil Sinthu"
          width={288}
          height={288}
          priority
          className="h-40 w-40 shrink-0 rounded-2xl border border-white/10 object-cover sm:h-56 sm:w-56 lg:h-72 lg:w-72"
        />
      </div>
      <dl className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse rounded-2xl border border-white/10 bg-slate-900/50 p-5">
            <dt className="mt-1 text-sm text-slate-400">{stat.label}</dt>
            <dd className="text-3xl font-bold text-white">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
