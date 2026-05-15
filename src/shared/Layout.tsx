import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Toolbar } from './Toolbar'

export function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', maxWidth: '100%' }}>
      {/* Sidenav */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Progress Bar placeholder (like mat-progress-bar) */}
        <div style={{ height: '4px', background: 'transparent' }} />

        {/* Toolbar */}
        <Toolbar onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Main Content */}
        <main style={{ flex: 1, overflow: 'auto', padding: '1rem', background: '#f5f5f5' }}>
          <Outlet />
        </main>

        {/* Footer */}
        <footer style={{
          padding: '8px 16px', textAlign: 'center',
          fontSize: '0.75rem', color: '#6b7280', borderTop: '1px solid #e5e7eb',
          background: '#fff',
        }}>
          Payment Hub EE v1.26.0 — The Mifos Initiative
        </footer>
      </div>
    </div>
  )
}
