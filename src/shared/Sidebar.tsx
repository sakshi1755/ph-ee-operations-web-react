import { NavLink } from 'react-router-dom'
import { useState } from 'react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const [userMgmtExpanded, setUserMgmtExpanded] = useState(false)

  const sidebarWidth = collapsed ? '6rem' : '18rem'

  return (
    <div style={{
      backgroundColor: '#1658BD', color: '#fff', minHeight: '100vh',
      width: sidebarWidth, transition: 'width 0.3s ease',
      display: 'flex', flexDirection: 'column', position: 'relative',
      boxShadow: '0 3px 1px -2px rgba(0,0,0,.2), 0 2px 2px 0 rgba(0,0,0,.14), 0 1px 5px 0 rgba(0,0,0,.12)',
    }}>
      {/* Brand */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between',
        padding: collapsed ? '2rem 0.5rem' : '2rem 1rem', margin: '1rem',
      }}>
        <span style={{ fontSize: '2rem' }}>P</span>
        {!collapsed && <span style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>PHEE</span>}
      </div>

      {/* Nav Items */}
      <nav>
        {/* Dashboard */}
        <NavLink to="/dashboard" end style={({ isActive }) => ({
          display: 'flex', alignItems: 'center', gap: '1rem',
          padding: '12px 24px', color: '#fff', textDecoration: 'none',
          fontSize: '0.95rem',
          backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
        })}>
          <span style={{ fontSize: '1.2rem', width: '1.8rem', textAlign: 'center' }}>📊</span>
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        {/* User Management (expandable) */}
        <div>
          <button onClick={() => setUserMgmtExpanded(!userMgmtExpanded)} style={{
            display: 'flex', alignItems: 'center', gap: '1rem', width: '100%',
            padding: '12px 24px', color: '#fff', background: 'none', border: 'none',
            fontSize: '0.95rem', cursor: 'pointer', textAlign: 'left',
          }}>
            <span style={{ fontSize: '1.2rem', width: '1.8rem', textAlign: 'center' }}>👥</span>
            {!collapsed && (
              <span style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                User Management
                <span style={{ fontSize: '0.8rem' }}>{userMgmtExpanded ? '▲' : '▼'}</span>
              </span>
            )}
          </button>

          {!collapsed && userMgmtExpanded && (
            <div style={{ padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <NavLink to="/users/create" style={{
                background: '#1658BD', border: 'none', color: '#fff', fontSize: '0.9rem',
                padding: '4px 1rem', borderRadius: '5px', textDecoration: 'none',
              }}>Create User</NavLink>
              <NavLink to="/users/user-requests" style={{
                background: '#1658BD', border: 'none', color: '#fff', fontSize: '0.9rem',
                padding: '4px 1rem', borderRadius: '5px', textDecoration: 'none',
              }}>User Requests</NavLink>
              <NavLink to="/users" style={{
                background: '#1658BD', border: 'none', color: '#fff', fontSize: '0.9rem',
                padding: '4px 1rem', borderRadius: '5px', textDecoration: 'none',
              }}>View Users</NavLink>
            </div>
          )}
        </div>

        {/* Settings */}
        <NavLink to="/settings" style={({ isActive }) => ({
          display: 'flex', alignItems: 'center', gap: '1rem',
          padding: '12px 24px', color: '#fff', textDecoration: 'none',
          fontSize: '0.95rem',
          backgroundColor: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
        })}>
          <span style={{ fontSize: '1.2rem', width: '1.8rem', textAlign: 'center' }}>⚙️</span>
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </nav>

      {/* Collapse Button */}
      <button onClick={onToggle} style={{
        position: 'absolute', bottom: '20px', right: '20px',
        width: '40px', height: '40px', borderRadius: '50%',
        background: '#fff', color: '#353b3b', border: 'none',
        cursor: 'pointer', fontSize: '1.2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {collapsed ? '→' : '←'}
      </button>
    </div>
  )
}
