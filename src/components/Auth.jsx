
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import './Auth.css'

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setError('')
    setMessage('')

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password
        })

        if (error) throw error

        if (!data.session) {
          setMessage(
            'Revisa tu correo electrónico para confirmar tu cuenta.'
          )
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

        if (error) throw error
      }
    } catch (error) {
      if (error.code === 'invalid_credentials') {
        setError('El correo o la contraseña no son correctos.')
      } else if (error.code === 'email_not_confirmed') {
        setError('Debes confirmar tu correo electrónico.')
      } else if (error.code === 'weak_password') {
        setError('Elige una contraseña más segura.')
      } else {
        setError('No hemos podido completar la solicitud. Inténtalo de nuevo.')
      }
    } finally {
      setLoading(false)
    }
  }

  function changeMode() {
    setIsSignUp(!isSignUp)
    setError('')
    setMessage('')
    setPassword('')
    setShowPassword(false)
  }

  return (
    <main className="auth-page">
      <section className="auth-card">

        <h1 className="auth-logo">k3pture</h1>

        <p className="auth-tagline">
          Todas tus historias, en un mismo lugar.
        </p>

        <h2>
          {isSignUp
            ? 'Crea tu cuenta'
            : '¡Bienvenida de nuevo!'}
        </h2>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <label htmlFor="auth-email">
            Correo electrónico
          </label>

          <input
            id="auth-email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="auth-password">
            Contraseña
          </label>

          <div className="auth-password">
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Tu contraseña"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={
                isSignUp ? 'new-password' : 'current-password'
              }
              minLength={isSignUp ? 8 : undefined}
              required
            />

            <button
              type="button"
              className="auth-show-password"
              aria-controls="auth-password"
              aria-pressed={showPassword}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Ocultar' : 'Ver'}
            </button>
          </div>

          {isSignUp && (
            <small>Mínimo 8 caracteres.</small>
          )}

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Un momento...'
              : isSignUp
                ? 'Crear cuenta'
                : 'Iniciar sesión'}
          </button>
        </form>

        <div className="auth-divider" />

        <p className="auth-switch-text">
          {isSignUp
            ? '¿Ya tienes una cuenta?'
            : '¿Todavía no tienes cuenta?'}
        </p>

        <button
          type="button"
          className="auth-switch"
          onClick={changeMode}
          disabled={loading}
        >
          {isSignUp
            ? 'Iniciar sesión'
            : 'Crear una cuenta'}
        </button>

      </section>
    </main>
  )
}
