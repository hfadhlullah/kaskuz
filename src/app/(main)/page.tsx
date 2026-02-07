"use client"

import { useState, useEffect } from "react"
import { Bell, RefreshCw, User } from "lucide-react"
import { PillButton } from "@/components/ui/pill-button"
import { ThreadCard } from "@/components/thread-card"
import { GlassCard } from "@/components/ui/glass-card"
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import Link from "next/link"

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
    community: {
        id: string
        name: string
        slug: string
    }
    stats: {
        likes: number
        comments: number
    }
    hashtags?: { hashtag: { name: string } }[]
}

export default function HomePage() {
    const [activeTab, setActiveTab] = useState<"for-you" | "followed">("for-you")
    const [threads, setThreads] = useState<Thread[]>([])
    const [loading, setLoading] = useState(true)
    const [refreshing, setRefreshing] = useState(false)

    const fetchThreads = async () => {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            const res = await fetch(`/api/threads?limit=20`, {
                cache: 'no-store',
                signal: controller.signal
            })
            clearTimeout(timeoutId);
            if (res.ok) {
                const data = await res.json()
                setThreads(data.threads || [])
            }
        } catch (error) {
            console.error("Failed to fetch threads:", error)
        } finally {
            setLoading(false)
            setRefreshing(false)
        }
    }

    useEffect(() => {
        let isMounted = true
        async function load() {
            setLoading(true)
            await fetchThreads()
        }
        load()
        return () => { isMounted = false }
    }, [activeTab])

    function handleRefresh() {
        setRefreshing(true)
        fetchThreads()
    }


    return (
        <div className="min-h-screen">
            {/* Floating header */}
            <header className="fixed top-0 left-0 right-0 z-40 safe-area-pt">
                <div className="flex items-center justify-between p-4 glass-heavy">
                    {/* Left Actions */}
                    <div className="w-20">
                        <button
                            className="p-2 rounded-full hover:bg-white/10 transition-colors"
                            onClick={handleRefresh}
                        >
                            <RefreshCw className={`h-4 w-4 text-muted-foreground ${refreshing ? "animate-spin" : ""}`} />
                        </button>
                        <SignedIn>
                            <button className="p-2 rounded-full hover:bg-white/10 transition-colors ml-1">
                                <Bell className="h-5 w-5 text-foreground" />
                            </button>
                        </SignedIn>
                    </div>

                    {/* Center Tabs */}
                    <div className="flex gap-1 bg-white/5 p-1 rounded-full border border-white/10">
                        <PillButton
                            active={activeTab === "for-you"}
                            onClick={() => setActiveTab("for-you")}
                        >
                            For You
                        </PillButton>
                        <PillButton
                            active={activeTab === "followed"}
                            onClick={() => setActiveTab("followed")}
                        >
                            Followed
                        </PillButton>
                    </div>

                    {/* Right Actions */}
                    <div className="w-20 flex justify-end">
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-all">
                                    Sign In
                                </button>
                            </SignInButton>
                        </SignedOut>
                        <SignedIn>
                            <div className="flex items-center gap-2">
                                <UserButton
                                    appearance={{
                                        elements: {
                                            userButtonAvatarBox: "h-9 w-9 ring-2 ring-primary/20",
                                            userButtonPopoverCard: "glass-heavy border-white/10 shadow-2xl",
                                        }
                                    }}
                                />
                            </div>
                        </SignedIn>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="pt-20 px-4 space-y-4 max-w-lg mx-auto pb-24">
                <SignedOut>
                    <GlassCard className="p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
                        <h2 className="text-xl font-bold mb-2">Welcome to KasKuz!</h2>
                        <p className="text-muted-foreground mb-4">Join 10,000+ members sharing their stories and building communities.</p>
                        <SignUpButton mode="modal">
                            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95">
                                Create Account (It's Free!)
                            </button>
                        </SignUpButton>
                    </GlassCard>
                </SignedOut>
                {loading && threads.length === 0 ? (
                    <div className="flex flex-col gap-6">
                        {[1, 2, 3].map((i) => (
                            <GlassCard key={i} className="animate-pulse h-48" />
                        ))}
                    </div>
                ) : threads.length === 0 ? (
                    <GlassCard className="text-center py-12">
                        <h2 className="text-xl font-bold">No threads yet</h2>
                        <p className="text-muted-foreground mt-2">
                            Stay tuned! New discussions will appear here soon.
                        </p>
                        <Link href="/create" className="inline-block mt-4 text-primary font-semibold">
                            Start the first one
                        </Link>
                    </GlassCard>
                ) : (
                    <div className="flex flex-col gap-6">
                        {threads.map((thread) => (
                            <Link key={thread.id} href={`/thread/${thread.id}`} className="block">
                                <ThreadCard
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
                                    hashtags={thread.hashtags?.map((h) => h.hashtag.name)}
                                />
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
