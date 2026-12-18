/**
 * Tappable answers. One choice by default, several with `multiple`.
 * `value` is a string, or an array when `multiple`. Options are strings
 * or `{ value, hint }`.
 */
export default function ChoiceGroup({ name, label, options, value, onChange, multiple = false, className = 'flex flex-wrap gap-3' }) {
  const isChosen = (v) => (multiple ? value.includes(v) : value === v)
  const pick = (v) => {
    if (!multiple) return onChange(v)
    onChange(isChosen(v) ? value.filter((x) => x !== v) : [...value, v])
  }

  return (
    <div role={multiple ? 'group' : 'radiogroup'} aria-label={label} className={className}>
      {options.map((option) => {
        const { value: v, hint } = typeof option === 'string' ? { value: option } : option
        return (
          <label
            key={v}
            className={`relative cursor-pointer px-5 py-3 ring-1 ring-paper/30 transition-colors ring-inset hover:bg-paper/10 has-checked:bg-paper has-checked:text-night has-checked:ring-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-paper ${hint ? 'rounded-2xl' : 'rounded-full text-center'}`}
          >
            <input type={multiple ? 'checkbox' : 'radio'} name={name} value={v} checked={isChosen(v)} onChange={() => pick(v)} className="sr-only" />
            <span className="block leading-snug">{v}</span>
            {hint && <span className="mt-1 block text-[0.95rem] leading-snug opacity-75">{hint}</span>}
          </label>
        )
      })}
    </div>
  )
}
