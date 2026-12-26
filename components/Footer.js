import profile from '../data/profile.json';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
      &copy; {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
