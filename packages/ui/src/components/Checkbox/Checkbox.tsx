import * as React from "react"
import { cn } from "@/utils/utils"

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** 复选框右侧标签内容 */
  label?: React.ReactNode
  /** 是否为半选状态 */
  indeterminate?: boolean
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, children, indeterminate = false, disabled, ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement>(null)

    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement)

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate
      }
    }, [indeterminate])

    const input = (
      <input
        ref={innerRef}
        type="checkbox"
        disabled={disabled}
        className={cn(
          "h-4 w-4 rounded border-gray-300 text-blue-500 accent-blue-500 focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    )

    const content = label ?? children
    if (!content) return input

    return (
      <label
        className={cn(
          "inline-flex items-center gap-2 text-sm text-gray-700",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
        )}
      >
        {input}
        <span>{content}</span>
      </label>
    )
  }
)
Checkbox.displayName = "Checkbox"
