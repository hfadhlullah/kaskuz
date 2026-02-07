import * as React from "react"
import { cn } from "@/lib/utils"

interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    active?: boolean
    size?: "sm" | "md" | "lg"
}

const PillButton = React.forwardRef<HTMLButtonElement, PillButtonProps>(
    ({ className, active, size = "md", children, ...props }, ref) => (
        <button
            ref={ref}
            className={cn(
                "rounded-full font-medium transition-all duration-200",
                size === "sm" && "px-3 py-1 text-xs",
                size === "md" && "px-4 py-2 text-sm",
                size === "lg" && "px-6 py-2.5 text-base",
                active
                    ? "bg-white text-black"
                    : "bg-white/10 text-white hover:bg-white/20",
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
)
PillButton.displayName = "PillButton"

export { PillButton }
