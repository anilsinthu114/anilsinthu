import { blank } from './schema';

export const inputClass = 'w-full rounded-lg border border-white/15 bg-slate-950 px-3 py-2 text-sm text-white focus:border-emerald-400';
export const smallButton = 'rounded-md border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-white/5 disabled:opacity-30';

const summary = (item) => item?.title || item?.name || item?.degree || item?.value || 'New entry';

export default function Field({ field, value, onChange, label = field.label }) {
  if (field.type === 'group') {
    return (
      <div className="space-y-4">
        {field.fields.map((child) => (
          <Field
            key={child.key}
            field={child}
            value={value[child.key] ?? blank(child)}
            onChange={(next) => onChange({ ...value, [child.key]: next })}
          />
        ))}
      </div>
    );
  }

  if (field.type === 'list') {
    const replace = (i, next) => onChange(value.map((item, j) => (j === i ? next : item)));
    const move = (i, step) => {
      const next = [...value];
      [next[i], next[i + step]] = [next[i + step], next[i]];
      onChange(next);
    };
    const remove = (i) => {
      if (field.item.type !== 'group' || window.confirm(`Remove "${summary(value[i])}"?`)) onChange(value.filter((_, j) => j !== i));
    };
    const controls = (i) => (
      <div className="flex shrink-0 gap-1">
        <button type="button" className={smallButton} onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move entry ${i + 1} up`}>↑</button>
        <button type="button" className={smallButton} onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={`Move entry ${i + 1} down`}>↓</button>
        <button type="button" className={smallButton} onClick={() => remove(i)} aria-label={`Remove entry ${i + 1}`}>✕</button>
      </div>
    );

    return (
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-semibold text-slate-200">{label}</legend>
        {value.map((item, i) =>
          field.item.type === 'group' ? (
            // Keys are positions: entries have no stable id, and all inputs are controlled.
            <details key={i} className="rounded-xl border border-white/10 bg-slate-900/50 p-3">
              <summary className="cursor-pointer text-sm font-medium text-white">{summary(item)}</summary>
              <div className="mt-3 flex justify-end">{controls(i)}</div>
              <Field field={field.item} value={item} onChange={(next) => replace(i, next)} />
            </details>
          ) : (
            <div key={i} className="flex items-center gap-2">
              <input className={inputClass} value={item} aria-label={`${label} ${i + 1}`} onChange={(e) => replace(i, e.target.value)} />
              {controls(i)}
            </div>
          )
        )}
        <button type="button" className={smallButton} onClick={() => onChange([...value, blank(field.item)])}>
          + Add to {label.toLowerCase()}
        </button>
      </fieldset>
    );
  }

  return (
    <label className="block">
      <span className="mb-1 block text-sm text-slate-300">{label}</span>
      {field.type === 'long' && <textarea rows={4} className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />}
      {field.type === 'choice' && (
        <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value)}>
          {field.options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      )}
      {(field.type === 'text' || field.type === 'url') && <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}
