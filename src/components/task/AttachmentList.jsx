import { FileText, X } from 'lucide-react'
import { formatBytes } from '../../lib/format'

export default function AttachmentList({ items, onRemove }) {
  if (items.length === 0) return null

  return (
    <ul className="mb-3 space-y-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center gap-3 rounded-lg border border-line bg-base p-2"
        >
          <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-md bg-raised text-muted">
            {item.type.startsWith('image/') ? (
              <img src={item.data} alt="" className="size-full object-cover" />
            ) : (
              <FileText size={18} aria-hidden />
            )}
          </span>

          <a href={item.data} download={item.name} className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium">{item.name}</span>
            <span className="block text-xs text-muted">{formatBytes(item.size)}</span>
          </a>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remover ${item.name}`}
            className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-raised hover:text-danger"
          >
            <X size={16} />
          </button>
        </li>
      ))}
    </ul>
  )
}
