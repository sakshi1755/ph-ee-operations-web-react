export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', height: '50vh',
    }}>
      <div style={{
        width: '64px', height: '64px', borderRadius: '48%',
        border: '2px solid #1658BD', background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '1rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}>
        <span style={{ fontSize: '1.5rem', color: '#1658BD' }}>🚧</span>
      </div>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#353b3b', marginBottom: '0.5rem' }}>{title}</h2>
      <p style={{ fontSize: '0.9rem', color: '#6b7280', textAlign: 'center', maxWidth: '400px' }}>{description}</p>
      <span style={{
        marginTop: '1rem', padding: '6px 16px', background: '#1658BD',
        color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 500,
      }}>
        Coming in GSoC 2026
      </span>
    </div>
  )
}
