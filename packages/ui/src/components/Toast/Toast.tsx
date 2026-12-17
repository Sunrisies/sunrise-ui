import * as React from "react"
import { cn } from "@/utils/utils"

export type ToastVariant = "default" | "success" | "error" | "warning"

export interface ToastOptions {
  /** 通知标题 */
  title: React.ReactNode
  /** 通知描述 */
  description?: React.ReactNode
  /** 通知风格 */
  variant?: ToastVariant
  /** 自动关闭时间（毫秒），小于等于 0 表示不自动关闭，默认 3000 */
  duration?: number
}

export interface ToastItem extends ToastOptions {
  id: string
}

interface ToastContextValue {
  toasts: ToastItem[]
  toast: (options: ToastOptions) => string
  dismiss: (id: string) => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

let toastCounter = 0

export function useToast() {
  const context = React.useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within ToastProvider")
  }
  return context
}

export interface ToastProviderProps {
  children?: React.ReactNode
  className?: string
}

export function ToastProvider({ children, className }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])

  const dismiss = React.useCallback((id: string) => {
    setToasts((previous) => previous.filter((item) => item.id !== id))
  }, [])

  const toast = React.useCallback((options: ToastOptions) => {
    toastCounter += 1
    const id = `toast-${toastCounter}`
    setToasts((previous) => [...previous, { ...options, id }])
    return id
  }, [])

  const value = React.useMemo(
    () => ({ toasts, toast, dismiss }),
    [toasts, toast, dismiss]
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport className={className} />
    </ToastContext.Provider>
  )
}

const toastVariantMap: Record<ToastVariant, string> = {
  default: "border-gray-200 bg-white text-gray-900",
  success: "border-green-200 bg-green-50 text-green-900",
  error: "border-red-200 bg-red-50 text-red-900",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-900",
}

export type ToastProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> &
  ToastOptions & {
    /** 关闭回调 */
    onDismiss?: () => void
    className?: string
  }

export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      title,
      description,
      variant = "default",
      duration = 3000,
      onDismiss,
      className,
      ...props
    },
    ref
  ) => {
    React.useEffect(() => {
      if (duration <= 0 || !onDismiss) return
      const timer = window.setTimeout(onDismiss, duration)
      return () => window.clearTimeout(timer)
    }, [duration, onDismiss])

    return (
      <div
        ref={ref}
        role={variant === "error" ? "alert" : "status"}
        aria-live={variant === "error" ? "assertive" : "polite"}
        className={cn(
          "pointer-events-auto flex w-80 items-start justify-between gap-3 rounded-lg border p-4 shadow-lg",
          toastVariantMap[variant],
          className
        )}
        {...props}
      >
        <div className="flex flex-col gap-1">
          <div className="text-sm font-medium">{title}</div>
          {description && <div className="text-sm opacity-80">{description}</div>}
        </div>
        {onDismiss && (
          <button
            type="button"
            aria-label="关闭通知"
            onClick={onDismiss}
            className="rounded-sm p-1 text-current opacity-70 hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          >
            ×
          </button>
        )}
      </div>
    )
  }
)
Toast.displayName = "Toast"

export interface ToastViewportProps {
  className?: string
}

export function ToastViewport({ className }: ToastViewportProps) {
  const { toasts, dismiss } = useToast()
  return (
    <div
      role="region"
      aria-label="通知"
      className={cn("fixed right-4 top-4 z-[60] flex flex-col gap-2", className)}
    >
      {toasts.map((item) => (
        <Toast
          key={item.id}
          title={item.title}
          description={item.description}
          variant={item.variant}
          duration={item.duration}
          onDismiss={() => dismiss(item.id)}
        />
      ))}
    </div>
  )
}
