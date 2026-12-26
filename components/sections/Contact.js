import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import profile from '../../data/profile.json';
import ContactForm from '../ContactForm';
import { Section, card } from '../ui';

const links = [
  { icon: FaEnvelope, label: profile.email, href: `mailto:${profile.email}` },
  { icon: FaLinkedin, label: 'linkedin.com/in/anilsinthu', href: profile.linkedin },
  { icon: FaGithub, label: 'github.com/anilsinthu114', href: profile.github },
];

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch" intro="For roles, collaboration or questions about my work.">
      <div className="grid gap-6 lg:grid-cols-5">
        <ul className="space-y-3 lg:col-span-2">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={href}>
              <a href={href} className={`${card} flex items-center gap-4 break-all text-slate-200 hover:border-white/25`}>
                <Icon aria-hidden="true" className="shrink-0 text-emerald-400" size={20} />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className={`${card} lg:col-span-3`}><ContactForm /></div>
      </div>
    </Section>
  );
}
