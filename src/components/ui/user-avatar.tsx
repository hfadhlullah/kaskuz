import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
    src?: string | null
    fallback: string
    size?: "sm" | "md" | "lg" | "xl"
    ring?: boolean
    online?: boolean
    className?: string
}

const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
}

export function UserAvatar({
    src,
    fallback,
    size = "md",
    ring,
    online,
    className,
}: UserAvatarProps) {
    return (
        <div className={cn("relative", className)}>
            <div
                className={cn(
                    ring &&
                    "p-0.5 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500"
                )}
            >
                <Avatar
                    className={cn(
                        sizeClasses[size],
                        ring && "border-2 border-background"
                    )}
                >
                    <AvatarImage src={src || undefined} />
                    <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                        {fallback}
                    </AvatarFallback>
                </Avatar>
            </div>
            {online && (
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
            )}
        </div>
    )
}
