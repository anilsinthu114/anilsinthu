import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Field, { inputClass, smallButton } from '../components/admin/Field';
import { documents, clean } from '../components/admin/schema';
import { client, load, publish, REPO } from '../components/admin/github';
import { card, primaryButton, secondaryButton } from '../components/ui';

const TOKEN_KEY = 'portfolio-admin-token';
const BRANCH_KEY = 'portfolio-admin-branch';
const RESUME_PATH = 'public/resume.pdf';
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const serialise = (value) => `${JSON.stringify(value, null, 2)}\n`;

export default function Admin() {
  const [token, setToken] = useState('');
  const [branch, setBranch] = useState(process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF || 'main');
  const [session, setSession] = useState(null); // { head, original }
  const [data, setData] = useState(null);
  const [resume, setResume] = useState(null); // { name, base64 }
  const [tab, setTab] = useState(documents[0].file);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { error, lines }
  const api = useRef(null);

  useEffect(() => {
    // The token lasts only as long as this browser tab.
    setToken(sessionStorage.getItem(TOKEN_KEY) || '');
    setBranch((current) => localStorage.getItem(BRANCH_KEY) || current);
  }, []);

  const changed = session
    ? documents.filter((d) => JSON.stringify(data[d.file]) !== JSON.stringify(session.original[d.file]))
    : [];
  const dirty = changed.length > 0 || resume !== null;

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const fail = (error) => {
    const lines = {
      401: ['GitHub did not accept the token. Check that it is copied fully and has not expired.'],
      404: [`Not found. Check that the branch "${branch}" exists, has the content files, and that the token can access ${REPO}.`],
      422: ['The branch changed since you loaded it, so nothing was published. Copy your edits, reload and apply them again.'],
    }[error.status] || [error.message];
    setMessage({ error: true, lines });
  };

  const open = async (e) => {
    e?.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      api.current = client(token.trim());
      const result = await load(api.current, branch.trim(), documents.map((d) => d.file));
      sessionStorage.setItem(TOKEN_KEY, token.trim());
      localStorage.setItem(BRANCH_KEY, branch.trim());
      setSession({ head: result.head, original: result.data });
      setData(result.data);
      setResume(null);
    } catch (error) {
      fail(error);
    } finally {
      setBusy(false);
    }
  };

  const signOut = () => {
    if (dirty && !window.confirm('Discard unpublished changes?')) return;
    sessionStorage.removeItem(TOKEN_KEY);
    setToken('');
    setSession(null);
    setData(null);
    setResume(null);
    setMessage(null);
  };

  const chooseResume = (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf' || file.size > MAX_RESUME_BYTES) {
      setMessage({ error: true, lines: ['The resume must be a PDF of 5 MB or less.'] });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setResume({ name: file.name, base64: reader.result.split(',')[1] });
      setData((current) => ({
        ...current,
        'data/profile.json': { ...current['data/profile.json'], resume: '/resume.pdf' },
      }));
    };
    reader.readAsDataURL(file);
  };

  const save = async () => {
    const errors = [];
    const cleaned = Object.fromEntries(documents.map((d) => [d.file, clean(d.root, data[d.file], d.label, errors)]));
    if (errors.length) {
      setMessage({ error: true, lines: ['Nothing was published. Fix these first:', ...errors] });
      return;
    }
    const files = documents
      .filter((d) => JSON.stringify(cleaned[d.file]) !== JSON.stringify(session.original[d.file]))
      .map((d) => ({ path: d.file, content: serialise(cleaned[d.file]) }));
    if (resume) files.push({ path: RESUME_PATH, base64: resume.base64 });
    if (!files.length) return;

    const names = files.map((f) => f.path.split('/').pop()).join(', ');
    if (!window.confirm(`Publish ${names} to the "${branch}" branch? This is visible in a public repository.`)) return;
    setBusy(true);
    setMessage(null);
    try {
      const head = await publish(api.current, branch.trim(), session.head, files, `Update portfolio content: ${names}`);
      setSession({ head, original: cleaned });
      setData(cleaned);
      setResume(null);
      setMessage({ error: false, lines: [`Published to "${branch}" (commit ${head.slice(0, 7)}). The site updates once Vercel finishes building.`] });
    } catch (error) {
      fail(error);
    } finally {
      setBusy(false);
    }
  };

  const current = documents.find((d) => d.file === tab);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Head>
        <title key="title">Portfolio admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-bold text-white">Portfolio admin</h1>

        <div role="status" aria-live="polite">
          {message && (
            <ul className={`mt-4 rounded-lg border p-4 text-sm ${message.error ? 'border-red-400/40 bg-red-400/10 text-red-200' : 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'}`}>
              {message.lines.map((line) => <li key={line}>{line}</li>)}
            </ul>
          )}
        </div>

        {!session ? (
          <form onSubmit={open} className={`${card} mt-6 space-y-4`}>
            <label className="block">
              <span className="mb-1 block text-sm">GitHub access token</span>
              <input type="password" required autoComplete="off" className={inputClass} value={token} onChange={(e) => setToken(e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm">Branch to edit</span>
              <input required className={inputClass} value={branch} onChange={(e) => setBranch(e.target.value)} />
            </label>
            <button type="submit" disabled={busy} className={primaryButton}>{busy ? 'Loading…' : 'Load content'}</button>
            <p className="text-sm leading-relaxed text-slate-400">
              Create a fine-grained token at GitHub → Settings → Developer settings, limited to the repository {REPO},
              with the permission <strong>Contents: Read and write</strong>. It is sent only to GitHub and forgotten when you close this tab.
            </p>
          </form>
        ) : (
          <>
            <div className="sticky top-0 z-10 -mx-4 mt-4 border-b border-white/10 bg-slate-950 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-slate-400">
                  Branch <strong className="text-white">{branch}</strong> · {dirty ? 'unpublished changes' : 'no changes'}
                </p>
                <div className="flex gap-2">
                  <button type="button" className={secondaryButton} onClick={signOut}>Sign out</button>
                  <button type="button" className={`${primaryButton} disabled:opacity-40`} disabled={!dirty || busy} onClick={save}>
                    {busy ? 'Publishing…' : 'Publish'}
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Sections">
                {documents.map((d) => (
                  <button
                    key={d.file}
                    type="button"
                    aria-pressed={tab === d.file}
                    onClick={() => setTab(d.file)}
                    className={`${smallButton} ${tab === d.file ? 'border-emerald-400 text-emerald-300' : ''}`}
                  >
                    {d.label}{changed.includes(d) ? ' •' : ''}
                  </button>
                ))}
              </div>
            </div>

            {tab === 'data/profile.json' && (
              <div className={`${card} mt-6`}>
                <label className="block text-sm">
                  <span className="mb-2 block font-semibold">Upload a new resume (PDF)</span>
                  <input type="file" accept="application/pdf" onChange={chooseResume} />
                </label>
                <p className="mt-2 text-sm text-slate-400">
                  {resume ? `${resume.name} will be published as /resume.pdf.` : 'The file becomes public. Leave out anything you do not want online, such as a phone number.'}
                </p>
              </div>
            )}

            <div className="mt-6">
              <Field
                key={tab}
                field={current.root}
                value={data[tab]}
                onChange={(next) => setData({ ...data, [tab]: next })}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// Rendered without the site navigation and footer.
Admin.bare = true;
