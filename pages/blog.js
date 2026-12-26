import Head from 'next/head';
import Link from 'next/link';
import blog from '../data/blog.json';

export default function Blog() {
  return (
    <article className="mx-auto max-w-3xl py-12 sm:py-20">
      <Head>
        <title key="title">{`Blog | Anil Sinthu`}</title>
      </Head>
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Blog</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">{blog.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-300">{blog.intro}</p>
      {blog.sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold text-white">{section.title}</h2>
          {section.body && <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-300">{section.body}</p>}
          {section.points?.length > 0 && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300 marker:text-emerald-400">
              {section.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
        </section>
      ))}
      {blog.closing && <p className="mt-10 border-t border-white/10 pt-6 leading-relaxed text-slate-300">{blog.closing}</p>}
      <Link href="/#projects" className="mt-6 inline-block text-sm font-medium text-emerald-400 hover:text-emerald-300">
        See what I have built since →
      </Link>
    </article>
  );
}
