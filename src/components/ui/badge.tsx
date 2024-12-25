import * as React from "react"

const badgeVariants = {
  default: "bg-gray-900 text-gray-50 hover:bg-gray-900/80",
  secondary: "bg-gray-100 text-gray-900 hover:bg-gray-100/80",
  success: "bg-green-100 text-green-800 hover:bg-green-100/80",
  warning: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80",
  destructive: "bg-red-100 text-red-800 hover:bg-red-100/80",
  outline: "text-gray-950 border border-gray-200 hover:bg-gray-100",
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof badgeVariants
}

function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-gray-950 focus:ring-offset-2 ${badgeVariants[variant]} ${className}`}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
