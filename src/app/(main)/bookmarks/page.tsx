"use client"

import { useState, useEffect } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { ThreadCard } from "@/components/thread-card"
import { ArrowLeft, Bookmark } from "lucide-react"
import Link from "next/link"
import { useUser } from "@clerk/nextjs"

interface Bookmark {
    id: string
    thread: {
        id: string
        title: string
        content: string
        image: string | null
        location: string | null
        author: {
            id: string
            username: string
            name: string | null
            avatar: string | null
        }
        _count: {
            comments: number
        }
    }
}

export default function BookmarksPage() {
    const { user } = useUser()
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchBookmarks() {
            try {
                const res = await fetch("/api/bookmarks")
                if (res.ok) {
                    const data = await res.json()
                    setBookmarks(data || [])
                }
            } catch (error) {
                console.error("Failed to fetch bookmarks:", error)
            } finally {
                setLoading(false)
            }
        }

        if (user) {
            fetchBookmarks()
        } else {
            setLoading(false)
        }
    }, [user])

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <GlassCard className="text-center">
                    <p className="text-muted-foreground">Please sign in to view bookmarks</p>
                    <Link href="/sign-in" className="text-primary mt-4 inline-block">
                        Sign In
                    </Link>
                </GlassCard>
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="sticky top-0 z-50 glass-heavy safe-area-pt">
                <div className="flex items-center gap-4 p-4">
                    <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="font-semibold">Bookmarks</h1>
                </div>
            </header>

            {/* Content */}
            <div className="p-4 max-w-lg mx-auto space-y-4">
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <GlassCard key={i} className="h-48 animate-pulse" />
                        ))}
                    </div>
                ) : bookmarks.length === 0 ? (
                    <GlassCard className="text-center py-12">
                        <Bookmark className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No bookmarks yet</p>
                        <p className="text-sm text-muted-foreground mt-2">
                            Save threads to read later
                        </p>
                    </GlassCard>
                ) : (
                    bookmarks.map((bookmark) => (
                        <Link key={bookmark.id} href={`/thread/${bookmark.thread.id}`}>
                            <ThreadCard
                                author={{
                                    name: bookmark.thread.author.name || bookmark.thread.author.username,
                                    username: bookmark.thread.author.username,
                                    avatar: bookmark.thread.author.avatar,
                                }}
                                content={bookmark.thread.content}
                                image={bookmark.thread.image}
                                stats={{
                                    likes: 0,
                                    comments: bookmark.thread._count.comments,
                                    shares: 0,
                                }}
                                location={bookmark.thread.location || undefined}
                            />
                        </Link>
                    ))
                )}
            </div>
        </div>
    )
}
