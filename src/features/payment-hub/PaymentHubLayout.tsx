import { Outlet, NavLink, useLocation } from 'react-router-dom'

const tabs = [
  { path: '/dashboard/paymenthub', label: 'Batches', end: true },
  { path: '/dashboard/paymenthub/transfers', label: 'Transfers' },
  { path: '/dashboard/paymenthub/bulk-import', label: 'Bulk Import' },
]

export function PaymentHubLayout() {
  const location = useLocation()

  return (
    <div>
      {/* Tab Bar matching Angular mat-tab style */}
      <div style={{
        display: 'flex', gap: '0', borderBottom: '2px solid #e5e7eb',
        marginBottom: '1rem', background: '#fff', borderRadius: '4px 4px 0 0',
        boxShadow: '0 2px 1px -1px rgba(0,0,0,.1)',
      }}>
        {tabs.map(tab => {
          const isActive = tab.end
            ? location.pathname === tab.path
            : location.pathname.startsWith(tab.path)
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              end={tab.end}
              style={{
                padding: '14px 24px', fontSize: '0.9rem', fontWeight: 500,
                textDecoration: 'none', textTransform: 'uppercase',
                letterSpacing: '0.05em', transition: 'all 0.2s',
                borderBottom: isActive ? '3px solid #1658BD' : '3px solid transparent',
                color: isActive ? '#1658BD' : '#6b7280',
                marginBottom: '-2px',
              }}
            >
              {tab.label}
            </NavLink>
          )
        })}
      </div>
      <Outlet />
    </div>
  )
}
