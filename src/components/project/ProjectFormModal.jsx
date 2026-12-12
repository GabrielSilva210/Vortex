import { useState } from 'react'
import { errorMessage } from '../../lib/errors'
import Button from '../ui/Button'
import Field, { controlClass } from '../ui/Field'
import Modal from '../ui/Modal'

export default function ProjectFormModal({ onSubmit, onClose }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmed = name.trim()

    if (!trimmed) {
      setError('Informe o nome do projeto.')
      return
    }

    setSaving(true)
    setError('')
    try {
      await onSubmit(trimmed)
    } catch (err) {
      setError(errorMessage(err))
      setSaving(false)
    }
  }

  return (
    <Modal label="Novo projeto" onClose={onClose} width="max-w-md">
      <form onSubmit={handleSubmit} className="p-6">
        <h2 className="text-lg font-semibold">Novo projeto</h2>
        <p className="mt-1 text-sm text-muted">
          Cada projeto tem seu próprio quadro e a sua lista de membros.
        </p>

        <div className="mt-5">
          <Field label="Nome do projeto">
            <input
              autoFocus
              value={name}
              maxLength={60}
              onChange={(event) => setName(event.target.value)}
              className={controlClass}
            />
          </Field>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-danger">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={saving}>
            Criar projeto
          </Button>
        </div>
      </form>
    </Modal>
  )
}
