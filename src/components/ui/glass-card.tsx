import * as React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "heavy" | "solid"
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ className, variant = "default", ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "rounded-xl p-4",
                variant === "default" && "bg-white/5 backdrop-blur-xl border border-white/10",
                variant === "heavy" && "bg-black/60 backdrop-blur-2xl border border-white/20",
                variant === "solid" && "bg-card border border-border",
                className
            )}
            {...props}
        />
    )
)
GlassCard.displayName = "GlassCard"

export { GlassCard }
