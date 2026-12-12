import { initialOf } from '../../lib/format'

const TONES = [
  'bg-[#1e2b52] text-[#9db8ff]',
  'bg-[#17382b] text-[#7fdcae]',
  'bg-[#443214] text-[#f2c274]',
  'bg-[#4a1f2a] text-[#f59bb0]',
  'bg-[#33244f] text-[#c4a8f5]',
  'bg-[#173a42] text-[#7fd3e3]',
]

function toneFor(id = '') {
  let hash = 0
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return TONES[hash % TONES.length]
}

export default function Avatar({ user, size = 24, neutral = false, className = '' }) {
  const tone = neutral ? 'bg-raised text-ink' : toneFor(user?.uid)

  return (
    <span
      title={user?.name}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.45) }}
      className={`grid shrink-0 place-items-center rounded-full font-semibold ${tone} ${className}`}
    >
      {initialOf(user?.name)}
    </span>
  )
}

export function AvatarStack({ users, max = 3, size = 22, ring = 'ring-surface', className = '' }) {
  const shown = users.slice(0, max)
  const hidden = users.length - shown.length

  return (
    <span className={`flex items-center -space-x-1.5 ${className}`}>
      {shown.map((user) => (
        <Avatar key={user.uid} user={user} size={size} className={`ring-2 ${ring}`} />
      ))}
      {hidden > 0 && (
        <span
          style={{ width: size, height: size }}
          className={`grid place-items-center rounded-full bg-raised text-[10px] font-semibold text-muted ring-2 ${ring}`}
        >
          +{hidden}
        </span>
      )}
    </span>
  )
}
