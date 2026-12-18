import * as React from "react"
import { cn } from "@/utils/utils"

export type TooltipSide = "top" | "bottom" | "left" | "right"

export interface TooltipProps {
  /** 提示内容 */
  content: React.ReactNode
  /** 触发提示的子元素 */
  children: React.ReactElement
  /** 提示显示方向 */
  side?: TooltipSide
  /** 显示延迟（毫秒），小于等于 0 表示立即显示 */
  delay?: number
  className?: string
}

const tooltipPositionMap: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
}

export function Tooltip({
  content,
  children,
  side = "top",
  delay = 0,
  className,
}: TooltipProps) {
  const [open, setOpen] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)
  const tooltipId = React.useId()

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  const show = () => {
    clearTimer()
    if (delay > 0) {
      timerRef.current = window.setTimeout(() => {
        setOpen(true)
        timerRef.current = null
      }, delay)
    } else {
      setOpen(true)
    }
  }

  const hide = () => {
    clearTimer()
    setOpen(false)
  }

  const child = React.cloneElement(children, {
    "aria-describedby": open ? tooltipId : undefined,
  } as React.HTMLAttributes<HTMLElement>)

  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {child}
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-50 w-max max-w-xs rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-md",
            tooltipPositionMap[side]
          )}
        >
          {content}
        </span>
      )}
    </span>
  )
}
