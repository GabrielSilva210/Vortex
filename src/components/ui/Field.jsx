export const controlClass =
  'h-10 w-full rounded-lg border border-line bg-base px-3 text-sm text-ink transition-colors placeholder:text-subtle focus:border-accent focus:outline-none'

export const labelClass = 'mb-1.5 block text-xs font-medium text-muted'

export default function Field({ label, children }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  )
}
