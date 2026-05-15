import { useState, useMemo } from 'react'

const mockBatches = Array.from({ length: 30 }, (_, i) => ({
  batchId: `batch-${crypto.randomUUID().slice(0, 8)}`,
  startedAt: new Date(Date.now() - Math.random() * 14 * 86400000).toISOString(),
  completedAt: Math.random() > 0.3 ? new Date(Date.now() - Math.random() * 86400000).toISOString() : null,
  sourceMinistry: ['Ministry of Finance', 'Ministry of Health', 'Social Welfare', 'Education Dept'][Math.floor(Math.random() * 4)],
  registeringInstitutionId: ['INST-001', 'INST-002', 'INST-003'][Math.floor(Math.random() * 3)],
  totalInstructionCount: Math.floor(Math.random() * 500) + 10,
  payerFsp: ['Treasury', 'Social Fund', 'Aid Org'][Math.floor(Math.random() * 3)],
  totalAmount: Math.floor(Math.random() * 1000000) / 100,
  ongoing: Math.floor(Math.random() * 50),
  successful: Math.floor(Math.random() * 400),
  failed: Math.floor(Math.random() * 20),
}))

function getStatus(b: typeof mockBatches[0]) {
  if (b.failed > 0 && b.ongoing === 0) return 'Completed With Failure'
  if (b.ongoing > 0) return 'In Progress'
  return 'Completed'
}

const statusColors: Record<string, string> = {
  'Completed': '#00A94F',
  'Completed With Failure': '#f59e0b',
  'In Progress': '#1658BD',
}

const formatDate = (d: string | null) => d ? new Date(d).toLocaleString() : '—'
const truncateId = (id: string) => id.length > 12 ? id.slice(0, 12) + '...' : id

export function BatchesTable() {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [batchRef, setBatchRef] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [pageSize, setPageSize] = useState(10)
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    let d = [...mockBatches]
    if (batchRef) d = d.filter(b => b.batchId.includes(batchRef))
    if (statusFilter) d = d.filter(b => getStatus(b) === statusFilter)
    return d
  }, [batchRef, statusFilter])

  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize)
  const totalPages = Math.ceil(filtered.length / pageSize)

  return (
    <div>
      {/* Filter Expansion Panel */}
      <div style={{
        background: '#fff', borderRadius: '4px', marginBottom: '1rem',
        boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
      }}>
        <div onClick={() => setFiltersOpen(!filtersOpen)} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '12px 24px', cursor: 'pointer',
        }}>
          {!filtersOpen && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['From Date', 'To Date', 'Source Ministry', 'Batch Reference Number', 'Bulk Amount', 'Registering Institution ID', 'Number of Instructions', 'Payer FSP', 'Status'].map(f => (
                <button key={f} style={{
                  padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem',
                  border: 'none', cursor: 'pointer', background: 'transparent', color: '#353b3b',
                }}>{f}</button>
              ))}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#353b3b' }}>
            <span>🔍</span>
            <h3 style={{ fontSize: '1rem', fontWeight: 500, margin: 0 }}>Filters</h3>
            <span>{filtersOpen ? '▲' : '▼'}</span>
          </div>
        </div>
        {filtersOpen && (
          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>From Date</label>
                <input type="date" style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>To Date</label>
                <input type="date" style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Batch Reference Number</label>
                <input value={batchRef} onChange={e => setBatchRef(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Status</label>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px', minWidth: '150px' }}>
                  <option value="">All</option>
                  <option value="Completed">Completed</option>
                  <option value="Completed With Failure">Completed With Failure</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>
            <button onClick={() => setFiltersOpen(false)} style={{
              marginTop: '16px', padding: '8px 24px', background: '#1658BD', color: '#fff',
              border: 'none', borderRadius: '4px', fontSize: '0.9rem', cursor: 'pointer',
              textTransform: 'uppercase', fontWeight: 500,
            }}>Search</button>
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{
        background: '#fff', borderRadius: '8px', overflow: 'hidden',
        boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Batch Reference Number', 'Start Time', 'Completed Time', 'Source Ministry', 'Registering Institution ID', 'Number of Instructions', 'Payer FSP', 'Amount', 'Status'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '14px 16px', fontSize: '0.8rem', fontWeight: 600,
                    color: '#6b7280', whiteSpace: 'nowrap', background: '#fafafa', borderBottom: '1px solid #e5e7eb',
                    position: 'sticky', top: 0,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((b, i) => {
                const status = getStatus(b)
                return (
                  <tr key={i} style={{ borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f5')}
                    onMouseLeave={e => (e.currentTarget.style.background = '#fff')}>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: '#1658BD' }}>{truncateId(b.batchId)}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{formatDate(b.startedAt)}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{formatDate(b.completedAt)}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{b.sourceMinistry}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{b.registeringInstitutionId}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', textAlign: 'center' }}>{b.totalInstructionCount}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{b.payerFsp}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{b.totalAmount.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem', fontWeight: 500, color: statusColors[status] || '#353b3b' }}>{status}</td>
                  </tr>
                )
              })}
              {paged.length === 0 && (
                <tr><td colSpan={9} style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>No data matching data found</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Paginator */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
          padding: '8px 16px', borderTop: '1px solid #e5e7eb', gap: '16px',
          fontSize: '0.8rem', color: '#6b7280',
        }}>
          <span>Items per page:</span>
          <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(0) }}
            style={{ border: 'none', background: 'transparent', fontSize: '0.8rem', cursor: 'pointer' }}>
            {[10, 25, 50, 100, 200].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <span>{page * pageSize + 1} – {Math.min((page + 1) * pageSize, filtered.length)} of {filtered.length}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={() => setPage(0)} disabled={page === 0} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page === 0 ? 0.3 : 1 }}>⏮</button>
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page === 0 ? 0.3 : 1 }}>◀</button>
            <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page >= totalPages - 1 ? 0.3 : 1 }}>▶</button>
            <button onClick={() => setPage(totalPages - 1)} disabled={page >= totalPages - 1} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page >= totalPages - 1 ? 0.3 : 1 }}>⏭</button>
          </div>
        </div>
      </div>
    </div>
  )
}
