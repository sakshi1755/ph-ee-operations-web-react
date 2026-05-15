import { useNavigate, useLocation } from 'react-router-dom'

const sections = [
  { label: 'Payment Hub', path: '/dashboard/paymenthub', icon: '💰' },
  { label: 'Vouchers', path: '/dashboard/vouchers', icon: '🎟️' },
  { label: 'Account Mapper', path: '/dashboard/account-mapper', icon: '👥' },
  { label: 'Visualizations', path: '/dashboard/visualizations', icon: '📈' },
  { label: 'G2P Payment Config', path: '/dashboard/configuration', icon: '📄' },
]

export function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', gap: '0',
      padding: '1rem',
    }}>
      {sections.map(section => {
        const isActive = location.pathname.startsWith(section.path)
        return (
          <div
            key={section.path}
            onClick={() => navigate(section.path)}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.backgroundColor = '#1658BD'
              el.querySelector('.card-title')!.setAttribute('style', 'color: #fff; font-size: 1rem; font-weight: 400; margin: 0;')
            }}
            onMouseLeave={e => {
              if (!isActive) {
                const el = e.currentTarget as HTMLDivElement
                el.style.backgroundColor = '#fff'
                el.querySelector('.card-title')!.setAttribute('style', 'color: #353b3b; font-size: 1rem; font-weight: 400; margin: 0;')
              }
            }}
            style={{
              borderRadius: '10px',
              border: '0.05rem solid #353b3b',
              width: '260px',
              height: '140px',
              margin: '15px 30px 15px 0',
              padding: '15px 20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
              gap: '1rem',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              backgroundColor: isActive ? '#1658BD' : '#fff',
              transition: 'background-color 0.2s ease',
            }}
          >
            {/* Icon in circle */}
            <div style={{
              fontSize: '1rem', padding: '0.8rem',
              border: '0.08rem solid #1658BD', backgroundColor: '#fff',
              borderRadius: '48%', width: '1.5rem', height: '1.5rem',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}>
              <span style={{ color: '#1658BD' }}>{section.icon}</span>
            </div>

            {/* Title */}
            <h4 className="card-title" style={{
              fontSize: '1rem', fontWeight: 400, margin: 0,
              color: isActive ? '#fff' : '#353b3b',
            }}>
              {section.label}
            </h4>
          </div>
        )
      })}
    </div>
  )
}
