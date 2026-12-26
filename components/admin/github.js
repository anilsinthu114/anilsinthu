// Reads and writes the site content with the GitHub API, using the editor's own token.
export const REPO = 'anilsinthu114/anilsinthu';

export function client(token) {
  return async function api(path, options = {}) {
    const res = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
      ...options,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const { message } = await res.json().catch(() => ({}));
      const error = new Error(message || `GitHub returned ${res.status}`);
      error.status = res.status;
      throw error;
    }
    return res.json();
  };
}

const decode = (base64) => new TextDecoder().decode(Uint8Array.from(atob(base64.replace(/\n/g, '')), (c) => c.charCodeAt(0)));

export async function load(api, branch, files) {
  const repo = await api('');
  if (!repo.permissions?.push) throw new Error('This token cannot write to the repository.');
  const head = (await api(`/git/ref/heads/${branch}`)).object.sha;
  const contents = await Promise.all(
    files.map(async (file) => [file, JSON.parse(decode((await api(`/contents/${file}?ref=${head}`)).content))])
  );
  return { head, data: Object.fromEntries(contents) };
}

// One commit for all changes. It fails, without overwriting, if the branch moved since loading.
export async function publish(api, branch, head, files, message) {
  const parent = await api(`/git/commits/${head}`);
  const tree = await Promise.all(
    files.map(async ({ path, content, base64 }) => {
      const entry = { path, mode: '100644', type: 'blob' };
      if (!base64) return { ...entry, content };
      const blob = await api('/git/blobs', { method: 'POST', body: JSON.stringify({ content: base64, encoding: 'base64' }) });
      return { ...entry, sha: blob.sha };
    })
  );
  const newTree = await api('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree }) });
  const commit = await api('/git/commits', { method: 'POST', body: JSON.stringify({ message, tree: newTree.sha, parents: [head] }) });
  await api(`/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha, force: false }) });
  return commit.sha;
}
