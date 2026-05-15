import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  }).format(new Date(date))
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    COMPLETED: 'text-success',
    SUCCESS: 'text-success',
    PENDING: 'text-warning',
    IN_PROGRESS: 'text-primary',
    FAILED: 'text-destructive',
    REJECTED: 'text-destructive',
  }
  return colors[status?.toUpperCase()] || 'text-muted-foreground'
}

export function getStatusBadgeClasses(status: string): string {
  const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium'
  const styles: Record<string, string> = {
    COMPLETED: `${base} bg-success/15 text-success`,
    SUCCESS: `${base} bg-success/15 text-success`,
    PENDING: `${base} bg-warning/15 text-warning`,
    IN_PROGRESS: `${base} bg-primary/15 text-primary`,
    FAILED: `${base} bg-destructive/15 text-destructive`,
    REJECTED: `${base} bg-destructive/15 text-destructive`,
  }
  return styles[status?.toUpperCase()] || `${base} bg-muted text-muted-foreground`
}
