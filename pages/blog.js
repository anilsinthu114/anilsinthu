import Head from 'next/head';
import Link from 'next/link';

const sections = [
  {
    title: 'Academics: a constant learning curve',
    body: 'I joined the B.Tech in Information Technology as a lateral-entry student after my diploma. Over those three years I explored cybersecurity, database management, web development, artificial intelligence and machine learning. Each semester brought new challenges and pushed me to improve my problem-solving.',
  },
  {
    title: 'Internships: first steps into the industry',
    body: 'Internships in cybersecurity, software testing and full-stack development gave me real-world exposure and helped bridge the gap between theory and practice.',
  },
  {
    title: 'Projects: learning by building',
    list: [
      ['Full-stack web development', 'websites and RESTful APIs'],
      ['Cybersecurity', 'real-time threat analysis and malware detection'],
      ['AI and machine learning', 'AI-based traffic management solutions'],
    ],
  },
  {
    title: 'Beyond the classroom',
    body: 'I contributed to the official JNTU-GV website as a full-stack developer and served as a coordinator for the WebBlaze workshop.',
  },
  {
    title: 'What came next',
    body: 'Towards graduation I focused on Linux, AWS and DevOps. In November 2025 I was appointed Programmer (Data Processing Officer) at the Digital Monitoring Cell of JNTU-GV, where I now build and run university systems.',
  },
];

export default function Blog() {
  return (
    <article className="mx-auto max-w-3xl py-12 sm:py-20">
      <Head>
        <title key="title">My College Journey | Anil Sinthu</title>
      </Head>
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Blog</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">My college life: a journey of growth and learning</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-300">
        My time at Jawaharlal Nehru Technological University Gurajada Vizianagaram (JNTU-GV) was transformative. College was
        more than academics: it was a platform for skill development, professional growth and personal change.
      </p>
      {sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold text-white">{section.title}</h2>
          {section.body && <p className="mt-3 leading-relaxed text-slate-300">{section.body}</p>}
          {section.list && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300 marker:text-emerald-400">
              {section.list.map(([name, detail]) => (
                <li key={name}><strong className="text-white">{name}:</strong> {detail}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <p className="mt-10 border-t border-white/10 pt-6 leading-relaxed text-slate-300">
        Those years made me a better problem-solver, a more confident professional and a lifelong learner.
      </p>
      <Link href="/#projects" className="mt-6 inline-block text-sm font-medium text-emerald-400 hover:text-emerald-300">
        See what I have built since →
      </Link>
    </article>
  );
}
