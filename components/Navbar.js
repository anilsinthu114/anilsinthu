import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';

const items = [
  ['featured', 'Featured'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['recognition', 'Recognition'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { pathname } = useRouter();

  useEffect(() => {
    if (pathname !== '/') return undefined;
    // A section is active while it crosses a thin band below the header.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-30% 0px -65% 0px' }
    );
    ['home', ...items.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  const links = [...items.map(([id, label]) => ({ id, label, href: `/#${id}` })), { id: 'blog', label: 'Blog', href: '/blog' }];
  const current = pathname === '/blog' ? 'blog' : active;

  const renderLink = ({ id, label, href }) => (
    <li key={id}>
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={current === id ? 'true' : undefined}
        className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${current === id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/#home" className="text-lg font-bold text-white">Anil Sinthu</Link>
        <ul className="hidden gap-1 lg:flex">{links.map(renderLink)}</ul>
        <button
          type="button"
          className="p-2 text-slate-200 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>
      {open && <ul className="border-t border-white/10 px-4 py-3 lg:hidden">{links.map(renderLink)}</ul>}
    </header>
  );
}
