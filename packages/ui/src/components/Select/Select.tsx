import * as React from "react"
import { cn } from "@/utils/utils"

export interface SelectOption {
  /** 选项显示内容 */
  label: React.ReactNode
  /** 选项值 */
  value: string
  /** 是否禁用 */
  disabled?: boolean
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** 选项列表 */
  options: SelectOption[]
  /** 占位选项文本 */
  placeholder?: string
  /** 选择框尺寸 */
  size?: "sm" | "default" | "lg"
  /** 是否处于错误状态 */
  error?: boolean
}

const selectSizeMap = {
  sm: "h-8 text-xs",
  default: "h-9 text-sm",
  lg: "h-10 text-base",
} as const

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, size = "default", error = false, disabled, ...props }, ref) => {
    return (
      <select
        ref={ref}
        disabled={disabled}
        className={cn(
          "w-full rounded-md border border-gray-300 bg-white px-3 text-gray-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-60",
          selectSizeMap[size],
          error ? "border-red-500 focus:ring-red-500" : "",
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    )
  }
)
Select.displayName = "Select"
