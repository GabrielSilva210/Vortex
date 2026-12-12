import { Check } from 'lucide-react'

export default function Logo() {
  return (
    <span className="grid size-6 place-items-center rounded-md bg-accent text-white">
      <Check size={14} strokeWidth={3} aria-hidden />
    </span>
  )
}
