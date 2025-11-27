import { ReactNode } from 'react'
import { useToast, type ToastType } from '@/hooks/useToast'

interface ToastProviderProps {
  children: ReactNode
  toasts: ReturnType<typeof useToast>['toasts']
  removeToast: (id: string) => void
}

const toastStyles: Record<ToastType, string> = {
  success: 'bg-green-50 border-green-200 text-green-800',
  error: 'bg-red-50 border-red-200 text-red-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
}

const toastIcons: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
}

export const ToastProvider = ({
  children,
  toasts,
  removeToast,
}: ToastProviderProps) => {
  return (
    <>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`min-w-[300px] p-4 rounded-lg border shadow-lg flex items-center gap-3 animate-in slide-in-from-right ${toastStyles[toast.type]}`}
          >
            <span className="text-lg font-bold">
              {toastIcons[toast.type]}
            </span>
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

