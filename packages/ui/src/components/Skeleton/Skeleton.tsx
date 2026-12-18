import * as React from "react"
import { cn } from "@/utils/utils"

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 是否显示为圆形骨架 */
  circle?: boolean
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, circle = false, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-gray-200",
        circle ? "rounded-full" : "rounded-md",
        className
      )}
      {...props}
    />
  )
)
Skeleton.displayName = "Skeleton"
