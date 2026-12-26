import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-200">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-slate-950">
        Skip to content
      </a>
      <Navbar />
      <main id="content" className="mx-auto w-full max-w-6xl flex-grow px-4 sm:px-6">{children}</main>
      <Footer />
    </div>
  );
}
