import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from '@/features/auth/LoginPage'
import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { Layout } from '@/shared/Layout'
import { Dashboard } from '@/features/dashboard/Dashboard'
import { PaymentHubLayout } from '@/features/payment-hub/PaymentHubLayout'
import { BatchesTable } from '@/features/payment-hub/BatchesTable'
import { TransfersTable } from '@/features/payment-hub/TransfersTable'
import { PlaceholderPage } from '@/shared/PlaceholderPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/paymenthub" element={<PaymentHubLayout />}>
            <Route index element={<BatchesTable />} />
            <Route path="transfers" element={<TransfersTable />} />
            <Route path="bulk-import" element={<PlaceholderPage title="Bulk Import" description="CSV batch upload with signature verification and progress tracking." />} />
          </Route>
          <Route path="/dashboard/vouchers" element={<PlaceholderPage title="Vouchers" description="Voucher creation, management, and bulk import for G2P disbursements." />} />
          <Route path="/dashboard/account-mapper" element={<PlaceholderPage title="Account Mapper" description="Beneficiary registration and account lookup management." />} />
          <Route path="/dashboard/visualizations" element={<PlaceholderPage title="Visualizations" description="Transaction analytics dashboards with real-time charts." />} />
          <Route path="/dashboard/configuration" element={<PlaceholderPage title="G2P Payment Config" description="Government-to-person payment program configuration." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
