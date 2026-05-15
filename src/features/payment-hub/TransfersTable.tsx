import { useState, useMemo } from 'react'

const mockTransfers = Array.from({ length: 50 }, (_, i) => ({
  transactionId: `tx-${crypto.randomUUID().slice(0, 8)}`,
  startedAt: new Date(Date.now() - Math.random() * 7 * 86400000).toISOString(),
  completedAt: Math.random() > 0.2 ? new Date(Date.now() - Math.random() * 3600000).toISOString() : null,
  clientCorrelationId: `SRC-${Math.floor(Math.random() * 9000 + 1000)}`,
  amount: Math.floor(Math.random() * 50000) / 100,
  payerDfspId: ['Treasury', 'Social Fund', 'Aid Org', 'Gov Agency'][Math.floor(Math.random() * 4)],
  status: ['Completed', 'Rejected', 'Partially Authorized', 'In Progress'][Math.floor(Math.random() * 4)],
}))

const statusColors: Record<string, string> = {
  'Completed': '#00A94F',
  'Rejected': '#FF4B5B',
  'Partially Authorized': '#f59e0b',
  'In Progress': '#1658BD',
}

const formatDate = (d: string | null) => d ? new Date(d).toLocaleString() : '—'
const truncateId = (id: string) => id.length > 12 ? id.slice(0, 12) + '...' : id

export function TransfersTable() {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [dateFilter, setDateFilter] = useState('')
  const [amountFilter, setAmountFilter] = useState('')
  const [txIdFilter, setTxIdFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [pageSize, setPageSize] = useState(10)
  const [page, setPage] = useState(0)

  // Active filter pills
  const activeFilters = {
    date: !!dateFilter,
    amount: !!amountFilter,
    transactionId: !!txIdFilter,
    transactionStatus: !!statusFilter,
  }

  const filtered = useMemo(() => {
    let d = [...mockTransfers]
    if (txIdFilter) d = d.filter(t => t.transactionId.includes(txIdFilter))
    if (statusFilter) d = d.filter(t => t.status === statusFilter)
    if (amountFilter) d = d.filter(t => t.amount <= parseFloat(amountFilter))
    return d
  }, [txIdFilter, statusFilter, amountFilter])

  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize)
  const totalPages = Math.ceil(filtered.length / pageSize)

  return (
    <div style={{ padding: '0' }}>
      {/* Filter Expansion Panel - matches mat-expansion-panel */}
      <div style={{
        background: '#fff', borderRadius: '4px', marginBottom: '1rem',
        boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
      }}>
        {/* Header */}
        <div
          onClick={() => setFiltersOpen(!filtersOpen)}
          style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 24px', cursor: 'pointer',
          }}
        >
          {/* Filter pills (when collapsed) */}
          {!filtersOpen && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {['Date', 'Amount', 'Transaction Reference Number', 'Status', 'Functional ID'].map(f => {
                const key = f.toLowerCase().replace(/ /g, '') as string
                const isActive = activeFilters[key as keyof typeof activeFilters]
                return (
                  <button key={f} style={{
                    padding: '6px 16px', borderRadius: '4px', fontSize: '0.85rem',
                    border: 'none', cursor: 'pointer',
                    background: isActive ? '#1658BD' : 'transparent',
                    color: isActive ? '#fff' : '#353b3b',
                    fontWeight: isActive ? 600 : 400,
                  }}>
                    {f}
                  </button>
                )
              })}
            </div>
          )}

          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem', color: '#353b3b',
          }}>
            <span style={{ fontSize: '1.1rem' }}>🔍</span>
            <h3 style={{ fontSize: '1rem', fontWeight: 500, margin: 0 }}>Filters</h3>
            <span>{filtersOpen ? '▲' : '▼'}</span>
          </div>
        </div>

        {/* Expanded filter form */}
        {filtersOpen && (
          <div style={{ padding: '0 24px 24px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2%' }}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Date</label>
                <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
                  style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px', fontSize: '0.9rem' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Amount</label>
                <input type="number" value={amountFilter} onChange={e => setAmountFilter(e.target.value)}
                  style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px', fontSize: '0.9rem' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Transaction Reference Number</label>
                <input value={txIdFilter} onChange={e => setTxIdFilter(e.target.value)}
                  style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px', fontSize: '0.9rem' }} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#6b7280', marginBottom: '4px' }}>Status</label>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                  style={{ padding: '8px 12px', border: '1px solid #bac1c1', borderRadius: '4px', fontSize: '0.9rem', minWidth: '150px' }}>
                  <option value="">All</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Partially Authorized">Partially Authorized</option>
                  <option value="In Progress">In Progress</option>
                </select>
              </div>
            </div>
            <button onClick={() => setFiltersOpen(false)} style={{
              padding: '8px 24px', background: '#1658BD', color: '#fff',
              border: 'none', borderRadius: '4px', fontSize: '0.9rem',
              cursor: 'pointer', textTransform: 'uppercase', fontWeight: 500,
            }}>
              Search
            </button>
          </div>
        )}
      </div>

      {/* Table Card - matches mat-card with mat-table */}
      <div style={{
        background: '#fff', borderRadius: '8px', overflow: 'hidden',
        boxShadow: '0 2px 1px -1px rgba(0,0,0,.2), 0 1px 1px 0 rgba(0,0,0,.14), 0 1px 3px 0 rgba(0,0,0,.12)',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                {['Transaction Reference Number', 'Start Time', 'Completed Time', 'Source Ministry', 'Bulk Amount', 'Payer FSP', 'Status'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '14px 16px',
                    fontSize: '0.8rem', fontWeight: 600, color: '#6b7280',
                    whiteSpace: 'nowrap', position: 'sticky', top: 0,
                    background: '#fafafa', borderBottom: '1px solid #e5e7eb',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((t, i) => (
                <tr key={i} style={{
                  borderBottom: '1px solid #f0f0f0', cursor: 'pointer',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f5')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#fff')}
                >
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem', color: '#1658BD' }}>
                    {truncateId(t.transactionId)}
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{formatDate(t.startedAt)}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{formatDate(t.completedAt)}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{truncateId(t.clientCorrelationId)}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{t.amount.toFixed(2)}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{t.payerDfspId}</td>
                  <td style={{
                    padding: '12px 16px', fontSize: '0.875rem', fontWeight: 500,
                    color: statusColors[t.status] || '#353b3b',
                  }}>{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Paginator - matches mat-paginator */}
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
            <button onClick={() => setPage(0)} disabled={page === 0}
              style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page === 0 ? 0.3 : 1 }}>⏮</button>
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
              style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page === 0 ? 0.3 : 1 }}>◀</button>
            <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}
              style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page >= totalPages - 1 ? 0.3 : 1 }}>▶</button>
            <button onClick={() => setPage(totalPages - 1)} disabled={page >= totalPages - 1}
              style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', opacity: page >= totalPages - 1 ? 0.3 : 1 }}>⏭</button>
          </div>
        </div>
      </div>
    </div>
  )
}
