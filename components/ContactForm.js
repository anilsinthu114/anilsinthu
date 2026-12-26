import { useState } from 'react';
import { useRouter } from 'next/router';
import profile from '../data/profile.json';
import { primaryButton } from './ui';

const empty = { name: '', subject: '', message: '' };
const inputClass = 'w-full rounded-lg border border-white/15 bg-slate-950/60 px-4 py-3 text-white placeholder:text-slate-500 focus:border-emerald-400';

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const router = useRouter();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // The site has no backend: the message is handed to the visitor's email app.
  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    router.push('/success');
  };

  const field = (name, label, props) => (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-slate-300">{label}</label>
      {props.rows ? (
        <textarea id={name} name={name} value={form[name]} onChange={update} required className={inputClass} {...props} />
      ) : (
        <input id={name} name={name} value={form[name]} onChange={update} required className={inputClass} {...props} />
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {field('name', 'Name', { type: 'text', autoComplete: 'name' })}
      {field('subject', 'Subject', { type: 'text' })}
      {field('message', 'Message', { rows: 5 })}
      <button type="submit" className={`${primaryButton} w-full`}>Open in email app</button>
      <p className="text-center text-sm text-slate-400">This opens a draft in your email app. Nothing is sent from this page.</p>
    </form>
  );
}
