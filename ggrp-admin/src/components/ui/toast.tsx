import React from 'react'

export interface ToastProps {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function Toast({ title, description, variant = 'default' }: ToastProps) {
  return (
    <div 
      className={`fixed top-4 right-4 p-4 rounded-md shadow-lg z-50 ${
        variant === 'destructive' 
          ? 'bg-red-500 text-white' 
          : 'bg-admin-panel border border-admin-border text-admin-text'
      }`}
    >
      {title && <div className="font-medium">{title}</div>}
      {description && <div className="text-sm opacity-90">{description}</div>}
    </div>
  )
}
