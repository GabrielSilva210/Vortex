import { Loader2 } from 'lucide-react'

export default function Splash() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-muted" role="status">
      <Loader2 size={22} className="animate-spin" aria-label="Carregando" />
    </div>
  )
}
