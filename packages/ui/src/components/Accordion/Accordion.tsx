import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/utils/utils"

export type AccordionType = "single" | "multiple"

interface AccordionContextValue {
  openValues: string[]
  toggleValue: (value: string) => void
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)

function useAccordionContext() {
  const context = React.useContext(AccordionContext)
  if (!context) {
    throw new Error("Accordion components must be used within Accordion")
  }
  return context
}

export interface AccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** 是否允许多项展开 */
  type?: AccordionType
  /** 受控展开项 */
  value?: string | string[]
  /** 非受控默认展开项 */
  defaultValue?: string | string[]
  /** 展开项变化回调 */
  onValueChange?: (value: string | string[] | undefined) => void
  /** single 模式下是否允许收起当前项 */
  collapsible?: boolean
}

const normalizeValues = (value?: string | string[]): string[] => {
  if (Array.isArray(value)) return value
  return value ? [value] : []
}

export function Accordion({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  collapsible = true,
  className,
  children,
  ...props
}: AccordionProps) {
  const [internalValues, setInternalValues] = React.useState<string[]>(
    () => normalizeValues(defaultValue)
  )
  const openValues = value !== undefined ? normalizeValues(value) : internalValues

  const toggleValue = React.useCallback(
    (itemValue: string) => {
      const isOpen = openValues.includes(itemValue)
      let nextValues: string[]
      if (type === "multiple") {
        nextValues = isOpen
          ? openValues.filter((current) => current !== itemValue)
          : [...openValues, itemValue]
      } else if (isOpen) {
        nextValues = collapsible ? [] : openValues
      } else {
        nextValues = [itemValue]
      }
      if (value === undefined) {
        setInternalValues(nextValues)
      }
      onValueChange?.(type === "multiple" ? nextValues : nextValues[0])
    },
    [collapsible, onValueChange, openValues, type, value]
  )

  return (
    <AccordionContext.Provider value={{ openValues, toggleValue }}>
      <div className={cn("w-full", className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  )
}

interface AccordionItemContextValue {
  open: boolean
  toggle: () => void
  triggerId: string
  contentId: string
}

const AccordionItemContext = React.createContext<AccordionItemContextValue | null>(null)

function useAccordionItemContext() {
  const context = React.useContext(AccordionItemContext)
  if (!context) {
    throw new Error("Accordion item components must be used within AccordionItem")
  }
  return context
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 当前项的唯一值 */
  value: string
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, ...props }, ref) => {
    const context = useAccordionContext()
    const baseId = React.useId()
    const open = context.openValues.includes(value)
    return (
      <AccordionItemContext.Provider
        value={{
          open,
          toggle: () => context.toggleValue(value),
          triggerId: `${baseId}-trigger`,
          contentId: `${baseId}-content`,
        }}
      >
        <div
          ref={ref}
          data-state={open ? "open" : "closed"}
          className={cn("border-b border-gray-200", className)}
          {...props}
        />
      </AccordionItemContext.Provider>
    )
  }
)
AccordionItem.displayName = "AccordionItem"

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const item = useAccordionItemContext()
  return (
    <button
      ref={ref}
      type="button"
      id={item.triggerId}
      aria-expanded={item.open}
      aria-controls={item.contentId}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) item.toggle()
      }}
      className={cn(
        "flex w-full items-center justify-between py-4 text-left text-sm font-medium transition-colors hover:underline focus:outline-hidden focus:ring-2 focus:ring-blue-500",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          "h-4 w-4 shrink-0 transition-transform",
          item.open ? "rotate-180" : ""
        )}
      />
    </button>
  )
})
AccordionTrigger.displayName = "AccordionTrigger"

export const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const item = useAccordionItemContext()
  if (!item.open) return null
  return (
    <div
      ref={ref}
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      className={cn("pb-4 text-sm text-gray-600", className)}
      {...props}
    >
      {children}
    </div>
  )
})
AccordionContent.displayName = "AccordionContent"
