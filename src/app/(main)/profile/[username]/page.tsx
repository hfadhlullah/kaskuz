"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { UserAvatar } from "@/components/ui/user-avatar"
import { PillButton } from "@/components/ui/pill-button"
import { ThreadCard } from "@/components/thread-card"
import { ArrowLeft, Settings, Calendar } from "lucide-react"
import Link from "next/link"
import { useUser, SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"

interface UserProfile {
    id: string
    username: string
    name: string | null
    avatar: string | null
    bio: string | null
    banner: string | null
    karma: number
    createdAt: string
    _count: {
        threads: number
        followedBy: number
        following: number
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

export default function ProfilePage() {
    const params = useParams()
    const { user: currentUser } = useUser()
    const [profile, setProfile] = useState<UserProfile | null>(null)
    const [threads, setThreads] = useState<Thread[]>([])
    const [activeTab, setActiveTab] = useState<"posts" | "replies" | "likes">("posts")
    const [loading, setLoading] = useState(true)
    const [isFollowing, setIsFollowing] = useState(false)

    const isOwnProfile = currentUser?.username === params.username

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch(`/api/users/${params.username}`)
                if (res.ok) {
                    const data = await res.json()
                    setProfile(data.user)
                    setThreads(data.threads || [])
                    setIsFollowing(data.isFollowing || false)
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchProfile()
    }, [params.username])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-muted-foreground">Loading...</div>
            </div>
        )
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">User not found</h1>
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
                {profile.banner ? (
                    <div className="h-48 overflow-hidden">
                        <img
                            src={profile.banner}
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


                {/* Top actions */}
                <div className="absolute top-4 right-4 flex items-center gap-3">
                    {isOwnProfile && (
                        <Link
                            href="/settings"
                            className="p-2 rounded-full glass hover:bg-white/20 transition-colors"
                        >
                            <Settings className="h-5 w-5" />
                        </Link>
                    )}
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
            </div>

            {/* Profile info */}
            <div className="px-4 -mt-16 relative z-10">
                <div className="flex items-end justify-between">
                    <UserAvatar
                        src={profile.avatar}
                        fallback={profile.name?.[0] || profile.username[0]}
                        size="xl"
                        ring
                    />

                    {!isOwnProfile && (
                        <PillButton
                            active={isFollowing}
                            onClick={() => setIsFollowing(!isFollowing)}
                            className={isFollowing ? "bg-transparent border border-white" : "bg-primary"}
                        >
                            {isFollowing ? "Following" : "Follow"}
                        </PillButton>
                    )}
                </div>

                <div className="mt-4">
                    <h1 className="text-2xl font-bold">{profile.name || profile.username}</h1>
                    <p className="text-muted-foreground">@{profile.username}</p>

                    {profile.bio && (
                        <p className="mt-3 text-foreground/80">{profile.bio}</p>
                    )}

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-6 mt-4">
                        <div className="flex items-center gap-1">
                            <span className="font-semibold">{profile._count.following}</span>
                            <span className="text-muted-foreground">following</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="font-semibold">{profile._count.followedBy}</span>
                            <span className="text-muted-foreground">followers</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="font-semibold">{profile.karma}</span>
                            <span className="text-muted-foreground">karma</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-4 mt-4 border-b border-border">
                <PillButton
                    active={activeTab === "posts"}
                    onClick={() => setActiveTab("posts")}
                >
                    Posts
                </PillButton>
                <PillButton
                    active={activeTab === "replies"}
                    onClick={() => setActiveTab("replies")}
                >
                    Replies
                </PillButton>
                <PillButton
                    active={activeTab === "likes"}
                    onClick={() => setActiveTab("likes")}
                >
                    Likes
                </PillButton>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col gap-6 max-w-lg mx-auto pb-24">
                {threads.length === 0 ? (
                    <GlassCard className="text-center py-12">
                        <p className="text-muted-foreground">No posts yet</p>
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
            </div>
        </div>
    )
}
