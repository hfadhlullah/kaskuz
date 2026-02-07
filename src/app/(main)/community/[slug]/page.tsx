"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { PillButton } from "@/components/ui/pill-button"
import { ThreadCard } from "@/components/thread-card"
import { ArrowLeft, Heart, Send, Users } from "lucide-react"
import Link from "next/link"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"

interface Community {
    id: string
    name: string
    slug: string
    description: string | null
    avatar: string | null
    banner: string | null
    _count: {
        members: number
        threads: number
    }
}

interface Thread {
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
    stats: {
        likes: number
        comments: number
    }
}

export default function CommunityPage() {
    const params = useParams()
    const [community, setCommunity] = useState<Community | null>(null)
    const [threads, setThreads] = useState<Thread[]>([])
    const [activeTab, setActiveTab] = useState<"threads" | "about">("threads")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchCommunity() {
            try {
                const res = await fetch(`/api/communities/${params.slug}`)
                if (res.ok) {
                    const data = await res.json()
                    setCommunity(data)
                }
            } catch (error) {
                console.error("Failed to fetch community:", error)
            }
        }

        async function fetchThreads() {
            try {
                const res = await fetch(`/api/threads?community=${params.slug}`)
                if (res.ok) {
                    const data = await res.json()
                    setThreads(data.threads || [])
                }
            } catch (error) {
                console.error("Failed to fetch threads:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchCommunity()
        fetchThreads()
    }, [params.slug])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-muted-foreground">Loading...</div>
            </div>
        )
    }

    if (!community) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Community not found</h1>
                    <Link href="/" className="text-primary mt-4 inline-block">
                        Go back home
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            {/* Header with banner */}
            <div className="relative">
                {community.banner ? (
                    <div className="h-48 overflow-hidden">
                        <img
                            src={community.banner}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    </div>
                ) : (
                    <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5" />
                )}

                {/* Back button */}
                <Link
                    href="/"
                    className="absolute top-4 left-4 p-2 rounded-full glass hover:bg-white/20 transition-colors"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Link>


                {/* Actions */}
                <div className="absolute top-4 right-4 flex items-center gap-3">
                    <button className="p-2.5 rounded-xl glass hover:bg-white/20 transition-all active:scale-90 group" title="Like Community">
                        <Heart className="h-5 w-5 text-white group-hover:fill-white transition-all" />
                    </button>
                    <SignedOut>
                        <SignInButton mode="modal">
                            <button className="text-sm font-semibold text-white/80 hover:text-white transition-all pr-2">
                                Sign In
                            </button>
                        </SignInButton>
                    </SignedOut>
                    <SignedIn>
                        <UserButton
                            appearance={{
                                elements: {
                                    userButtonAvatarBox: "h-9 w-9 ring-2 ring-primary/20",
                                    userButtonPopoverCard: "glass-heavy border-white/10 shadow-2xl",
                                }
                            }}
                        />
                    </SignedIn>
                </div>

                {/* Community info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-end gap-4">
                        {community.avatar ? (
                            <img
                                src={community.avatar}
                                alt={community.name}
                                className="h-20 w-20 rounded-2xl border-4 border-background object-cover"
                            />
                        ) : (
                            <div className="h-20 w-20 rounded-2xl border-4 border-background bg-primary/20 flex items-center justify-center">
                                <Users className="h-8 w-8 text-primary" />
                            </div>
                        )}
                        <div className="flex-1">
                            <h1 className="text-2xl font-bold">{community.name}</h1>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                <span>{community._count.members} members</span>
                                <span>{community._count.threads} threads</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-4 border-b border-border">
                <PillButton
                    active={activeTab === "threads"}
                    onClick={() => setActiveTab("threads")}
                >
                    Threads
                </PillButton>
                <PillButton
                    active={activeTab === "about"}
                    onClick={() => setActiveTab("about")}
                >
                    About
                </PillButton>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-6 max-w-lg mx-auto pb-24">
                {activeTab === "threads" && (
                    <>
                        {threads.length === 0 ? (
                            <GlassCard className="text-center py-12">
                                <p className="text-muted-foreground">No threads yet</p>
                                <p className="text-sm text-muted-foreground mt-2">
                                    Be the first to start a discussion!
                                </p>
                            </GlassCard>
                        ) : (
                            threads.map((thread) => (
                                <ThreadCard
                                    key={thread.id}
                                    author={{
                                        name: thread.author.name || thread.author.username,
                                        username: thread.author.username,
                                        avatar: thread.author.avatar,
                                    }}
                                    content={thread.content}
                                    image={thread.image}
                                    stats={{
                                        likes: thread.stats.likes,
                                        comments: thread.stats.comments,
                                        shares: 0,
                                    }}
                                    location={thread.location || undefined}
                                />
                            ))
                        )}
                    </>
                )}

                {activeTab === "about" && (
                    <GlassCard>
                        <h2 className="font-semibold mb-2">About</h2>
                        <p className="text-muted-foreground">
                            {community.description || "No description provided."}
                        </p>
                    </GlassCard>
                )}
            </div>
        </div>
    )
}
