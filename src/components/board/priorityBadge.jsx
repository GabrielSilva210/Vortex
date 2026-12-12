import { PRIORITIES } from '../../lib/constants'

const BARS = [3, 6, 9, 12]

export default function PriorityBadge({ priority, muted = false }) {
  const { label, level, color } = PRIORITIES[priority]

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 ${muted ? 'opacity-60' : ''}`}>
      <svg width="13" height="12" viewBox="0 0 13 12" aria-hidden>
        {BARS.map((height, index) => (
          <rect
            key={height}
            x={index * 4}
            y={12 - height}
            width="2.5"
            height={height}
            rx="1"
            fill={index < level ? color : '#34343b'}
          />
        ))}
      </svg>
      {label}
    </span>
  )
}
