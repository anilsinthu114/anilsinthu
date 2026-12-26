// Describes every editable field. A field missing here is kept as it is when publishing.
const text = (key, label, extra) => ({ key, label, type: 'text', ...extra });
const long = (key, label, extra) => ({ key, label, type: 'long', ...extra });
const url = (key, label, extra) => ({ key, label, type: 'url', ...extra });
const list = (key, label, item, extra) => ({ key, label, type: 'list', item, ...extra });
const strings = (key, label, extra) => list(key, label, { type: 'text' }, extra);
const group = (key, label, fields) => ({ key, label, type: 'group', fields });
const optional = { optional: true };

export const documents = [
  { file: 'data/profile.json', label: 'Profile', root: group(null, 'Profile', [
    text('name', 'Name'), text('title', 'Job title'), text('organisation', 'Organisation'),
    text('availability', 'Availability badge (leave empty to hide)', optional),
    long('summary', 'Summary'), text('email', 'Email'), url('github', 'GitHub URL'), url('linkedin', 'LinkedIn URL'),
    url('resume', 'Resume link'),
    list('stats', 'Headline figures', group(null, 'Figure', [text('value', 'Value'), text('label', 'Label')])),
    group('featured', 'Featured project', [
      text('title', 'Title'), url('url', 'Live URL'), url('repo', 'Source code URL'), text('role', 'Your role'),
      long('problem', 'Problem'), long('solution', 'Solution'), strings('highlights', 'What you built'),
      text('status', 'Status'), strings('techStack', 'Technologies'),
    ]),
  ]) },
  { file: 'data/experiences.json', label: 'Experience', root: list(null, 'Roles, newest first', group(null, 'Role', [
    text('title', 'Title'), text('company', 'Organisation'),
    text('period', 'Period (end with "Present" for your current role)'), text('location', 'Location'),
    strings('achievements', 'What you did'),
  ])) },
  { file: 'data/projects.json', label: 'Projects', root: list(null, 'Projects', group(null, 'Project', [
    { key: 'group', label: 'Category', type: 'choice', options: [['university', 'University platforms'], ['other', 'Academic & personal']] },
    text('title', 'Title'), long('description', 'Description'), strings('techStack', 'Technologies'),
    url('liveLink', 'Live URL (optional)', optional), url('link', 'Source code URL (optional)', optional),
  ])) },
  { file: 'data/skills.json', label: 'Skills', root: list(null, 'Skill categories', group(null, 'Category', [
    text('name', 'Category name'), strings('skills', 'Skills'),
  ])) },
  { file: 'data/aboutData.json', label: 'Education', root: group(null, 'Education', [
    list('education', 'Qualifications', group(null, 'Qualification', [
      text('degree', 'Degree'), text('institution', 'Institution'), text('university', 'University or board', optional),
      text('year', 'Years'), strings('achievements', 'Highlights'),
    ])),
    strings('hobbies', 'Interests'),
  ]) },
  { file: 'data/certifications.json', label: 'Recognition', root: list(null, 'Awards and certificates', group(null, 'Award', [
    text('name', 'Name'), text('issuer', 'Issued by'), text('date', 'Date'), long('description', 'Description'),
    url('link', 'Certificate URL (optional)', optional),
  ])) },
  { file: 'data/roles.json', label: 'Roles', root: group(null, 'Roles', [strings('roles', 'Roles shown under your summary')]) },
  { file: 'data/blog.json', label: 'Blog', root: group(null, 'Blog', [
    text('title', 'Title'), long('intro', 'Introduction'),
    list('sections', 'Sections', group(null, 'Section', [
      text('title', 'Heading'), long('body', 'Text (optional)', optional), strings('points', 'Bullet points', optional),
    ])),
    long('closing', 'Closing line (optional)', optional),
  ]) },
];

export function blank(field) {
  if (field.type === 'list') return [];
  if (field.type === 'group') return Object.fromEntries(field.fields.filter((f) => !f.optional).map((f) => [f.key, blank(f)]));
  if (field.type === 'choice') return field.options[0][0];
  return '';
}

const safeUrl = /^(https?:\/\/|mailto:|\/)\S+$/;

// Returns a cleaned copy (trimmed, empty optional fields removed) and adds problems to `errors`.
export function clean(field, value, path, errors) {
  if (field.type === 'group') {
    const out = { ...value };
    field.fields.forEach((child) => {
      const result = clean(child, out[child.key] ?? blank(child), `${path} → ${child.label}`, errors);
      if (child.optional && (result === '' || result.length === 0) && child.key !== 'availability') delete out[child.key];
      else out[child.key] = result;
    });
    return out;
  }
  if (field.type === 'list') {
    return value.map((item, i) => clean(field.item, item, `${path} ${i + 1}`, errors));
  }
  const result = String(value).trim();
  if (!result && !field.optional) errors.push(`${path} is empty`);
  if (result && field.type === 'url' && !safeUrl.test(result)) errors.push(`${path} must start with https://, http://, mailto: or /`);
  return result;
}
