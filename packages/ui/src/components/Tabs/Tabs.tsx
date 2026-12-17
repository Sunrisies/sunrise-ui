import * as React from "react"
import { cn } from "@/utils/utils"

interface TabsContextValue {
  value: string
  onValueChange: (value: string) => void
  baseId: string
  orientation: "horizontal" | "vertical"
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

function useTabsContext() {
  const context = React.useContext(TabsContext)
  if (!context) {
    throw new Error("Tabs components must be used within Tabs")
  }
  return context
}

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** 受控当前值 */
  value?: string
  /** 非受控默认值 */
  defaultValue?: string
  /** 切换标签回调 */
  onValueChange?: (value: string) => void
  /** 标签排列方向 */
  orientation?: "horizontal" | "vertical"
}

export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  orientation = "horizontal",
  className,
  children,
  ...props
}: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const currentValue = value !== undefined ? value : internalValue
  const baseId = React.useId()

  const handleValueChange = React.useCallback(
    (nextValue: string) => {
      if (value === undefined) {
        setInternalValue(nextValue)
      }
      onValueChange?.(nextValue)
    },
    [value, onValueChange]
  )

  return (
    <TabsContext.Provider
      value={{
        value: currentValue,
        onValueChange: handleValueChange,
        baseId,
        orientation,
      }}
    >
      <div
        className={cn(
          "flex flex-col gap-2",
          orientation === "vertical" ? "flex-row" : "",
          className
        )}
        data-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  )
}

export const TabsList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useTabsContext()
    return (
      <div
        ref={ref}
        role="tablist"
        aria-orientation={orientation}
        className={cn(
          "inline-flex items-center gap-1 rounded-md bg-gray-100 p-1 text-gray-600",
          orientation === "vertical" ? "flex-col items-stretch" : "",
          className
        )}
        {...props}
      />
    )
  }
)
TabsList.displayName = "TabsList"

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 标签值 */
  value: string
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, disabled, onClick, ...props }, ref) => {
    const context = useTabsContext()
    const selected = context.value === value

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${context.baseId}-tab-${value}`}
        aria-controls={`${context.baseId}-panel-${value}`}
        aria-selected={selected}
        tabIndex={selected ? 0 : -1}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center rounded-sm px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
          selected ? "bg-white text-gray-900 shadow-sm" : "hover:text-gray-900",
          className
        )}
        onClick={(event) => {
          onClick?.(event)
          if (!disabled) context.onValueChange(value)
        }}
        {...props}
      />
    )
  }
)
TabsTrigger.displayName = "TabsTrigger"

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 标签值 */
  value: string
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const context = useTabsContext()
    if (context.value !== value) return null
    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${context.baseId}-panel-${value}`}
        aria-labelledby={`${context.baseId}-tab-${value}`}
        className={cn("mt-2", className)}
        {...props}
      />
    )
  }
)
TabsContent.displayName = "TabsContent"
