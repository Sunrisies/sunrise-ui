import * as React from "react"
import { cn } from "@/utils/utils"

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type"> {
  /** 受控选中状态 */
  checked?: boolean
  /** 非受控默认选中状态 */
  defaultChecked?: boolean
  /** 状态变化回调 */
  onCheckedChange?: (checked: boolean) => void
  /** 开关尺寸 */
  size?: "sm" | "default" | "lg"
}

const switchSizeMap = {
  sm: { track: "h-4 w-8", thumb: "h-3 w-3", on: "translate-x-4" },
  default: { track: "h-5 w-9", thumb: "h-4 w-4", on: "translate-x-4" },
  lg: { track: "h-6 w-11", thumb: "h-5 w-5", on: "translate-x-5" },
} as const

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      disabled,
      size = "default",
      ...props
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
    const isChecked = checked !== undefined ? checked : internalChecked
    const sizeClasses = switchSizeMap[size]

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event)
      if (event.defaultPrevented) return
      const nextChecked = !isChecked
      if (checked === undefined) {
        setInternalChecked(nextChecked)
      }
      onCheckedChange?.(nextChecked)
    }

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          "relative inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50",
          sizeClasses.track,
          isChecked ? "bg-blue-500" : "bg-gray-300",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "inline-block transform rounded-full bg-white shadow transition-transform",
            sizeClasses.thumb,
            isChecked ? sizeClasses.on : "translate-x-0"
          )}
        />
      </button>
    )
  }
)
Switch.displayName = "Switch"
