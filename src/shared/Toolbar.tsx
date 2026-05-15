import { useAuthStore } from '@/features/auth/store/auth.store'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

interface ToolbarProps {
  onToggleSidebar: () => void
}

export function Toolbar({ onToggleSidebar }: ToolbarProps) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      margin: '1rem 1rem 0 1rem', padding: '1rem',
      border: '1px solid #bac1c1', borderRadius: '4px', background: '#fff',
    }}>
      {/* Left: Language / Tenant placeholder */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>EN</span>
        <span style={{ fontSize: '0.875rem', color: '#bac1c1' }}>|</span>
        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{user?.tenantId || 'gorilla'}</span>
      </div>

      {/* Right: User info cards + avatar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
      }}>
        {/* User email card */}
        <div style={{
          padding: '8px 12px', background: '#fff', borderRadius: '4px',
          boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
          fontSize: '0.875rem', color: '#353b3b',
        }}>
          {user?.username || 'mifos'}
        </div>

        {/* User role card */}
        <div style={{
          padding: '8px 12px', background: '#fff', borderRadius: '4px',
          boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
          fontSize: '0.875rem', color: '#353b3b',
        }}>
          {user?.roles?.[0] || 'Admin'}
        </div>

        {/* User avatar */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#fff', border: '1px solid #bac1c1',
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', color: '#353b3b', boxShadow: 'none',
          }}>
            👤
          </button>

          {/* Dropdown arrow */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '0.9rem', color: '#353b3b', marginLeft: '4px',
          }}>
            {menuOpen ? '▲' : '▼'}
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div style={{
              position: 'absolute', right: 0, top: '50px', width: '180px',
              background: '#fff', borderRadius: '4px', zIndex: 100,
              boxShadow: '0 2px 4px -1px rgba(0,0,0,.2), 0 4px 5px 0 rgba(0,0,0,.14), 0 1px 10px 0 rgba(0,0,0,.12)',
            }}>
              <button onClick={() => navigate('/settings')} style={{
                display: 'flex', alignItems: 'center', gap: '8px', width: '100%',
                padding: '12px 16px', background: 'none', border: 'none',
                cursor: 'pointer', fontSize: '0.875rem', color: '#353b3b',
              }}>
                ⚙️ Settings
              </button>
              <button onClick={handleLogout} style={{
                display: 'flex', alignItems: 'center', gap: '8px', width: '100%',
                padding: '12px 16px', background: 'none', border: 'none',
                cursor: 'pointer', fontSize: '0.875rem', color: '#353b3b',
                borderTop: '1px solid #e5e7eb',
              }}>
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
