"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { UserAvatar } from "@/components/ui/user-avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark, Send } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useUser } from "@clerk/nextjs"

interface Thread {
    id: string
    title: string
    content: string
    image: string | null
    location: string | null
    createdAt: string
    author: {
        id: string
        username: string
        name: string | null
        avatar: string | null
    }
    community: {
        id: string
        name: string
        slug: string
    }
    comments: Comment[]
    stats: {
        likes: number
        comments: number
    }
}

interface Comment {
    id: string
    content: string
    createdAt: string
    author: {
        id: string
        username: string
        name: string | null
        avatar: string | null
    }
    replies?: Comment[]
}

export default function ThreadPage() {
    const params = useParams()
    const { user } = useUser()
    const [thread, setThread] = useState<Thread | null>(null)
    const [loading, setLoading] = useState(true)
    const [newComment, setNewComment] = useState("")
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        async function fetchThread() {
            try {
                const res = await fetch(`/api/threads/${params.id}`)
                if (res.ok) {
                    const data = await res.json()
                    setThread(data)
                }
            } catch (error) {
                console.error("Failed to fetch thread:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchThread()
    }, [params.id])

    async function handleSubmitComment() {
        if (!newComment.trim() || !thread) return

        setSubmitting(true)
        try {
            const res = await fetch("/api/comments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    content: newComment,
                    threadId: thread.id,
                }),
            })

            if (res.ok) {
                const comment = await res.json()
                setThread({
                    ...thread,
                    comments: [comment, ...thread.comments],
                    stats: {
                        ...thread.stats,
                        comments: thread.stats.comments + 1,
                    },
                })
                setNewComment("")
            }
        } catch (error) {
            console.error("Failed to post comment:", error)
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-muted-foreground">Loading...</div>
            </div>
        )
    }

    if (!thread) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Thread not found</h1>
                    <Link href="/" className="text-primary mt-4 inline-block">
                        Go back home
                    </Link>
                </div>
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
                    <h1 className="font-semibold truncate">Thread</h1>
                </div>
            </header>

            {/* Thread content */}
            <div className="p-4 max-w-lg mx-auto">
                <GlassCard>
                    {/* Author */}
                    <div className="flex items-center gap-3 mb-4">
                        <Link href={`/profile/${thread.author.username}`}>
                            <UserAvatar
                                src={thread.author.avatar}
                                fallback={thread.author.name?.[0] || thread.author.username[0]}
                                ring
                            />
                        </Link>
                        <div>
                            <Link href={`/profile/${thread.author.username}`} className="font-semibold hover:underline">
                                {thread.author.name || thread.author.username}
                            </Link>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span>@{thread.author.username}</span>
                                <span>·</span>
                                <Link href={`/community/${thread.community.slug}`} className="hover:underline">
                                    {thread.community.name}
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold mb-2">{thread.title}</h2>

                    {/* Content */}
                    <p className="text-foreground/90 whitespace-pre-wrap">{thread.content}</p>

                    {/* Image */}
                    {thread.image && (
                        <div className="relative mt-4 rounded-xl overflow-hidden aspect-video">
                            <Image
                                src={thread.image}
                                alt=""
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                    )}

                    {/* Location */}
                    {thread.location && (
                        <p className="mt-3 text-sm text-muted-foreground">📍 {thread.location}</p>
                    )}

                    {/* Timestamp */}
                    <p className="mt-4 text-sm text-muted-foreground">
                        {new Date(thread.createdAt).toLocaleString()}
                    </p>

                    {/* Actions */}
                    <div className="flex items-center justify-around mt-4 pt-4 border-t border-border">
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Heart className="h-5 w-5" />
                            <span>{thread.stats.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <MessageCircle className="h-5 w-5" />
                            <span>{thread.stats.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Share2 className="h-5 w-5" />
                        </button>
                        <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                            <Bookmark className="h-5 w-5" />
                        </button>
                    </div>
                </GlassCard>

                {/* Comment input */}
                {user && (
                    <div className="flex items-center gap-3 mt-4">
                        <UserAvatar
                            src={user.imageUrl}
                            fallback={user.username?.[0] || "U"}
                            size="sm"
                        />
                        <div className="flex-1 flex gap-2">
                            <Input
                                placeholder="Write a comment..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className="flex-1 bg-card border-border"
                            />
                            <Button
                                size="icon"
                                onClick={handleSubmitComment}
                                disabled={!newComment.trim() || submitting}
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}

                {/* Comments */}
                <div className="mt-6 space-y-4">
                    <h3 className="font-semibold">Comments ({thread.stats.comments})</h3>

                    {thread.comments.length === 0 ? (
                        <GlassCard className="text-center py-8">
                            <p className="text-muted-foreground">No comments yet</p>
                            <p className="text-sm text-muted-foreground mt-1">Be the first to comment!</p>
                        </GlassCard>
                    ) : (
                        thread.comments.map((comment) => (
                            <GlassCard key={comment.id}>
                                <div className="flex items-start gap-3">
                                    <Link href={`/profile/${comment.author.username}`}>
                                        <UserAvatar
                                            src={comment.author.avatar}
                                            fallback={comment.author.name?.[0] || comment.author.username[0]}
                                            size="sm"
                                        />
                                    </Link>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <Link href={`/profile/${comment.author.username}`} className="font-semibold text-sm hover:underline">
                                                {comment.author.name || comment.author.username}
                                            </Link>
                                            <span className="text-xs text-muted-foreground">
                                                {new Date(comment.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm mt-1">{comment.content}</p>
                                    </div>
                                </div>
                            </GlassCard>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
