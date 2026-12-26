import Head from 'next/head';
import Link from 'next/link';
import { primaryButton, secondaryButton } from './ui';

const tones = {
  success: { code: 'text-emerald-400', ring: 'border-emerald-400/30 bg-emerald-400/10' },
  client: { code: 'text-amber-300', ring: 'border-amber-300/30 bg-amber-300/10' },
  server: { code: 'text-red-300', ring: 'border-red-300/30 bg-red-300/10' },
};

export default function StatusPage({ code, title, message, onRetry }) {
  const tone = tones[code < 400 ? 'success' : code < 500 ? 'client' : 'server'];

  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <Head>
        <title key="title">{`${title} | Anil Sinthu`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <p className={`rounded-2xl border px-6 py-3 text-5xl font-bold tracking-tight sm:text-6xl ${tone.ring} ${tone.code}`}>
        {code}
      </p>
      <h1 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-400">{message}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <button type="button" onClick={onRetry} className={primaryButton}>Try again</button>
        )}
        <Link href="/" className={onRetry ? secondaryButton : primaryButton}>Go to home page</Link>
        <Link href="/#contact" className={secondaryButton}>Contact me</Link>
      </div>
    </section>
  );
}
