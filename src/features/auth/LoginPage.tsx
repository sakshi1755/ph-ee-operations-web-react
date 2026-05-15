import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from './store/auth.store'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoading } = useAuthStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [tenant, setTenant] = useState('gorilla')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      const success = await login(username, password, tenant)
      if (success) navigate('/dashboard')
    } catch {
      setError('Authentication failed. Please try again.')
    }
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', background: '#f5f5f5',
    }}>
      <div style={{
        background: '#1658BD', color: '#fff', padding: '2rem',
        width: '60%', maxWidth: '600px', borderRadius: '2rem',
      }}>
        {/* Brand */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '0.5rem', margin: '2rem auto',
        }}>
          <span style={{ fontSize: '2rem' }}>P</span>
          <span style={{ fontSize: '1.8rem', fontWeight: 600 }}>PHEE</span>
        </div>

        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
          Backoffice Login
        </h2>

        {error && (
          <div style={{
            background: 'rgba(255,75,91,0.2)', border: '1px solid rgba(255,75,91,0.4)',
            borderRadius: '4px', padding: '8px 12px', marginBottom: '1rem',
          }}>
            <p style={{ fontSize: '0.875rem' }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Tenant */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '4px' }}>Tenant *</label>
            <select
              value={tenant}
              onChange={e => setTenant(e.target.value)}
              style={{
                width: '100%', padding: '10px 12px', border: 'none',
                borderRadius: '4px', fontSize: '1rem', background: '#fff', color: '#353b3b',
              }}
            >
              <option value="gorilla">gorilla</option>
              <option value="phdefault">phdefault</option>
              <option value="greenbank">greenbank</option>
            </select>
          </div>

          {/* Username */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '4px' }}>Username *</label>
            <input
              type="text" value={username} onChange={e => setUsername(e.target.value)}
              required autoComplete="off"
              style={{
                width: '100%', padding: '10px 12px', border: 'none',
                borderRadius: '4px', fontSize: '1rem', background: '#fff', color: '#353b3b',
              }}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '4px' }}>Password *</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'} value={password}
                onChange={e => setPassword(e.target.value)} required
                style={{
                  width: '100%', padding: '10px 12px', paddingRight: '40px', border: 'none',
                  borderRadius: '4px', fontSize: '1rem', background: '#fff', color: '#353b3b',
                }}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: '1.1rem',
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem',
          }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', cursor: 'pointer' }}>
              <input type="checkbox" /> Remember me
            </label>
            <button type="button" style={{
              background: 'none', border: 'none', color: '#fff', cursor: 'pointer',
              fontSize: '0.875rem', textDecoration: 'underline',
            }}>
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button type="submit" disabled={isLoading || !username || !password}
            style={{
              width: '100%', padding: '12px', background: '#fff', color: '#1658BD',
              border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 600,
              cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em',
              opacity: (!username || !password) ? 0.7 : 1,
            }}
          >
            {isLoading ? 'Logging in...' : 'LOGIN'}
          </button>
        </form>
      </div>
    </div>
  )
}
