import Image from "next/image"
import { GlassCard } from "@/components/ui/glass-card"
import { UserAvatar } from "@/components/ui/user-avatar"
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

interface ThreadCardProps {
    author: {
        name: string
        username: string
        avatar?: string | null
    }
    content: string
    image?: string | null
    stats: {
        likes: number
        comments: number
        shares: number
    }
    location?: string
    hashtags?: string[]
    className?: string
}

function formatCount(count: number): string {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`
    return count.toString()
}

export function ThreadCard({
    author,
    content,
    image,
    stats,
    location,
    hashtags,
    className,
}: ThreadCardProps) {
    return (
        <GlassCard className={cn("overflow-hidden", className)}>
            {image && (
                <div className="relative -mx-4 -mt-4 mb-4 aspect-[4/5] overflow-hidden">
                    <Image
                        src={image}
                        alt=""
                        fill
                        className="object-cover"
                        unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Floating stats on image */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                        <ActionButton icon={<Heart className="h-6 w-6" />} count={stats.likes} vertical />
                        <ActionButton icon={<MessageCircle className="h-6 w-6" />} count={stats.comments} vertical />
                        <ActionButton icon={<Share2 className="h-6 w-6" />} count={stats.shares} vertical />
                        <ActionButton icon={<Bookmark className="h-6 w-6" />} vertical />
                        <ActionButton icon={<MoreHorizontal className="h-6 w-6" />} vertical />
                    </div>
                </div>
            )}

            <div className="flex items-start gap-3">
                <UserAvatar
                    src={author.avatar}
                    fallback={author.name[0]}
                    ring
                />
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{author.name}</span>
                        <span className="text-xs text-muted-foreground">
                            @{author.username}
                        </span>
                        {location && (
                            <span className="text-xs text-muted-foreground">
                                📍 {location}
                            </span>
                        )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {content}
                    </p>
                    {hashtags && hashtags.length > 0 && (
                        <div className="flex gap-2 mt-2">
                            {hashtags.map((tag) => (
                                <span key={tag} className="text-xs text-primary">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {!image && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <ActionButton icon={<Heart className="h-5 w-5" />} count={stats.likes} />
                    <ActionButton icon={<MessageCircle className="h-5 w-5" />} count={stats.comments} />
                    <ActionButton icon={<Share2 className="h-5 w-5" />} count={stats.shares} />
                    <ActionButton icon={<Bookmark className="h-5 w-5" />} />
                </div>
            )}
        </GlassCard>
    )
}

function ActionButton({
    icon,
    count,
    vertical,
}: {
    icon: React.ReactNode
    count?: number
    vertical?: boolean
}) {
    return (
        <button
            className={cn(
                "flex items-center gap-1.5 text-white/60 hover:text-white transition-colors",
                vertical && "flex-col"
            )}
        >
            {icon}
            {count !== undefined && (
                <span className="text-xs">{formatCount(count)}</span>
            )}
        </button>
    )
}
