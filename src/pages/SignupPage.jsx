import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import Button from '../components/ui/Button'
import Field, { controlClass } from '../components/ui/Field'
import { authErrorMessage, signUp } from '../services/auth'

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const setField = (name) => (event) => setForm((current) => ({ ...current, [name]: event.target.value }))

  async function handleSubmit(event) {
    event.preventDefault()

    if (form.password.length < 6) {
      setError('A senha precisa ter pelo menos 6 caracteres.')
      return
    }
    if (form.password !== form.confirm) {
      setError('As senhas não coincidem.')
      return
    }

    setLoading(true)
    setError('')
    try {
      await signUp({ name: form.name.trim(), email: form.email.trim(), password: form.password })
    } catch (err) {
      setError(authErrorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Leva menos de um minuto."
      footer={
        <>
          Já tem conta?{' '}
          <Link to="/login" className="font-medium text-ink hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Nome">
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={setField('name')}
            className={controlClass}
          />
        </Field>

        <Field label="E-mail">
          <input
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={setField('email')}
            className={controlClass}
          />
        </Field>

        <Field label="Senha">
          <input
            type="password"
            required
            autoComplete="new-password"
            value={form.password}
            onChange={setField('password')}
            className={controlClass}
          />
        </Field>

        <Field label="Confirmar senha">
          <input
            type="password"
            required
            autoComplete="new-password"
            value={form.confirm}
            onChange={setField('confirm')}
            className={controlClass}
          />
        </Field>

        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}

        <Button type="submit" loading={loading} className="w-full">
          Criar conta
        </Button>
      </form>
    </AuthLayout>
  )
}
