import { useState } from 'react'
import { UserMinus } from 'lucide-react'
import { errorMessage } from '../../lib/errors'
import { addMemberByEmail, removeMember } from '../../services/projects'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'
import Field, { controlClass } from '../ui/Field'
import Modal from '../ui/Modal'

export default function MembersModal({ project, members, currentUserId, onClose }) {
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [busy, setBusy] = useState(false)

  const isOwner = project.ownerId === currentUserId

  async function handleInvite(event) {
    event.preventDefault()
    if (!email.trim()) return

    setBusy(true)
    setFeedback(null)
    try {
      const user = await addMemberByEmail(project, email)
      setFeedback({ type: 'success', text: `${user.name} agora faz parte do projeto.` })
      setEmail('')
    } catch (err) {
      setFeedback({ type: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  async function handleRemove(member) {
    setFeedback(null)
    try {
      await removeMember(project.id, member.uid)
    } catch (err) {
      setFeedback({ type: 'error', text: errorMessage(err) })
    }
  }

  return (
    <Modal label="Membros do projeto" onClose={onClose} width="max-w-md">
      <div className="p-6">
        <h2 className="text-lg font-semibold">Membros</h2>
        <p className="mt-1 text-sm text-muted">{project.name}</p>

        <form onSubmit={handleInvite} className="mt-5 flex items-end gap-2">
          <div className="flex-1">
            <Field label="Convidar por e-mail">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nome@email.com"
                className={controlClass}
              />
            </Field>
          </div>
          <Button type="submit" loading={busy}>
            Convidar
          </Button>
        </form>

        {feedback && (
          <p
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`mt-3 text-sm ${feedback.type === 'error' ? 'text-danger' : 'text-success'}`}
          >
            {feedback.text}
          </p>
        )}

        <ul className="mt-6 divide-y divide-line">
          {members.map((member) => (
            <li key={member.uid} className="flex items-center gap-3 py-3">
              <Avatar user={member} size={32} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{member.name}</p>
                <p className="truncate text-xs text-muted">{member.email}</p>
              </div>
              {member.uid === project.ownerId ? (
                <span className="text-xs text-muted">Dono</span>
              ) : (
                isOwner && (
                  <button
                    type="button"
                    onClick={() => handleRemove(member)}
                    aria-label={`Remover ${member.name}`}
                    className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-raised hover:text-danger"
                  >
                    <UserMinus size={16} />
                  </button>
                )
              )}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  )
}
