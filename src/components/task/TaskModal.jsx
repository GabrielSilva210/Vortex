import { useState } from 'react'
import { Paperclip, Trash2, UserMinus, UserPlus } from 'lucide-react'
import { PRIORITIES, STATUSES } from '../../lib/constants'
import { errorMessage } from '../../lib/errors'
import {
  addAttachment,
  readAttachment,
  removeAttachment,
} from '../../services/attachments'
import { createTask, deleteTask, joinTask, leaveTask, updateTask } from '../../services/tasks'
import { useAttachments } from '../../hooks/useAttachments'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'
import Field, { controlClass, labelClass } from '../ui/Field'
import Modal from '../ui/Modal'
import AttachmentList from './attachmentList'

function initialForm(task, status) {
  if (!task) {
    return { title: '', description: '', status, priority: 'medium', dueDate: '' }
  }
  return {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ?? '',
  }
}

export default function TaskModal({ projectId, task, initialStatus = 'open', members, userId, onClose }) {
  const isEdit = Boolean(task)

  const [form, setForm] = useState(() => initialForm(task, initialStatus))
  const [draftAssignees, setDraftAssignees] = useState([])
  const [pendingFiles, setPendingFiles] = useState([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  const storedAttachments = useAttachments(projectId, task?.id)
  const attachments = isEdit ? storedAttachments : pendingFiles

  const assigneeIds = isEdit ? (task.assigneeIds ?? []) : draftAssignees
  const assignees = assigneeIds
    .map((id) => members.find((member) => member.uid === id))
    .filter(Boolean)
  const joined = assigneeIds.includes(userId)

  const setField = (name) => (event) => setForm((current) => ({ ...current, [name]: event.target.value }))

  async function toggleJoin() {
    if (!isEdit) {
      setDraftAssignees(joined ? [] : [userId])
      return
    }

    setError('')
    try {
      await (joined ? leaveTask : joinTask)(projectId, task.id, userId)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  async function handleFiles(event) {
    const files = Array.from(event.target.files)
    event.target.value = ''
    setError('')

    for (const file of files) {
      try {
        const attachment = await readAttachment(file)
        if (isEdit) {
          await addAttachment(projectId, task.id, userId, attachment)
        } else {
          setPendingFiles((current) => [...current, { ...attachment, id: crypto.randomUUID() }])
        }
      } catch (err) {
        setError(errorMessage(err))
      }
    }
  }

  async function handleRemoveAttachment(id) {
    if (!isEdit) {
      setPendingFiles((current) => current.filter((file) => file.id !== id))
      return
    }

    try {
      await removeAttachment(projectId, task.id, id)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const title = form.title.trim()

    if (!title) {
      setError('Dê um título à tarefa.')
      return
    }

    const values = {
      title,
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      dueDate: form.dueDate || null,
    }

    setSaving(true)
    setError('')
    try {
      if (isEdit) {
        await updateTask(projectId, task.id, values)
      } else {
        const taskId = await createTask(projectId, userId, { ...values, assigneeIds: draftAssignees })
        for (const file of pendingFiles) {
          await addAttachment(projectId, taskId, userId, file)
        }
      }
      onClose()
    } catch (err) {
      setError(errorMessage(err))
      setSaving(false)
    }
  }

  async function handleDelete() {
    setSaving(true)
    try {
      await deleteTask(projectId, task.id)
      onClose()
    } catch (err) {
      setError(errorMessage(err))
      setSaving(false)
    }
  }

  return (
    <Modal label={isEdit ? `Editar ${task.code}` : 'Nova tarefa'} onClose={onClose} width="max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div className="px-6 pb-2 pr-14 pt-5">
          <p className="text-xs font-medium text-muted">{isEdit ? task.code : 'Nova tarefa'}</p>
          <input
            autoFocus
            aria-label="Título da tarefa"
            placeholder="Título da tarefa"
            maxLength={120}
            value={form.title}
            onChange={setField('title')}
            className="mt-1 w-full bg-transparent text-xl font-semibold placeholder:text-subtle focus:outline-none"
          />
        </div>

        <div className="grid gap-6 px-6 py-4 md:grid-cols-[1fr_220px]">
          <div className="space-y-6">
            <Field label="Descrição">
              <textarea
                rows={5}
                maxLength={2000}
                value={form.description}
                onChange={setField('description')}
                placeholder="Detalhe o que precisa ser feito"
                className={`${controlClass} h-auto resize-y py-2.5 leading-5`}
              />
            </Field>

            <div>
              <span className={labelClass}>Anexos</span>
              <AttachmentList items={attachments} onRemove={handleRemoveAttachment} />
              <label className="inline-flex h-10 items-center gap-2 rounded-lg border border-dashed border-line-strong px-4 text-[13px] text-muted transition-colors hover:border-accent hover:text-ink">
                <Paperclip size={15} aria-hidden />
                Anexar arquivo
                <input
                  type="file"
                  multiple
                  accept=".png,.jpg,.jpeg,.svg,.pdf"
                  onChange={handleFiles}
                  className="sr-only"
                />
              </label>
              <p className="mt-2 text-xs text-subtle">PNG, JPG, SVG ou PDF, até 700 KB cada.</p>
            </div>
          </div>

          <aside className="space-y-5">
            <Field label="Status">
              <select value={form.status} onChange={setField('status')} className={controlClass}>
                {STATUSES.map((status) => (
                  <option key={status.id} value={status.id}>
                    {status.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Prioridade">
              <select value={form.priority} onChange={setField('priority')} className={controlClass}>
                {Object.entries(PRIORITIES).map(([id, { label }]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Prazo">
              <input
                type="date"
                value={form.dueDate}
                onChange={setField('dueDate')}
                className={controlClass}
              />
            </Field>

            <div>
              <span className={labelClass}>Participantes</span>
              {assignees.length > 0 && (
                <ul className="mb-2.5 space-y-2">
                  {assignees.map((member) => (
                    <li key={member.uid} className="flex items-center gap-2.5 text-[13px]">
                      <Avatar user={member} size={22} />
                      <span className="truncate">{member.name}</span>
                    </li>
                  ))}
                </ul>
              )}
              <Button variant="secondary" onClick={toggleJoin} className="w-full">
                {joined ? (
                  <>
                    <UserMinus size={15} aria-hidden />
                    Sair da tarefa
                  </>
                ) : (
                  <>
                    <UserPlus size={15} aria-hidden />
                    Entrar na tarefa
                  </>
                )}
              </Button>
            </div>
          </aside>
        </div>

        {error && (
          <p role="alert" className="px-6 pb-3 text-sm text-danger">
            {error}
          </p>
        )}

        <footer className="flex items-center justify-between gap-3 border-t border-line px-6 py-4">
          <div>
            {isEdit &&
              (confirmingDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted">Excluir esta tarefa?</span>
                  <Button variant="danger" onClick={handleDelete} loading={saving}>
                    Excluir
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirmingDelete(false)}>
                    Não
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" onClick={() => setConfirmingDelete(true)}>
                  <Trash2 size={15} aria-hidden />
                  Excluir
                </Button>
              ))}
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" loading={saving}>
              {isEdit ? 'Salvar' : 'Criar tarefa'}
            </Button>
          </div>
        </footer>
      </form>
    </Modal>
  )
}
