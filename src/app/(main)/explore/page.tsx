"use client"

import { useState, useEffect } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { PillButton } from "@/components/ui/pill-button"
import { Input } from "@/components/ui/input"
import { Search, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"

interface Community {
    id: string
    name: string
    slug: string
    description: string | null
    avatar: string | null
    category: string | null
    _count: {
        members: number
        threads: number
    }
}

export default function ExplorePage() {
    const [communities, setCommunities] = useState<Community[]>([])
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchCommunities() {
            try {
                const res = await fetch(`/api/communities${search ? `?search=${search}` : ""}`)
                if (res.ok) {
                    const data = await res.json()
                    setCommunities(data)
                }
            } catch (error) {
                console.error("Failed to fetch communities:", error)
            } finally {
                setLoading(false)
            }
        }

        const debounce = setTimeout(fetchCommunities, 300)
        return () => clearTimeout(debounce)
    }, [search])

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-40 safe-area-pt">
                <div className="flex items-center gap-4 p-4 glass-heavy">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Search communities..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10 h-11 bg-white/5 border-white/10 rounded-2xl focus:ring-primary/50 transition-all text-sm"
                        />
                    </div>
                    <div>
                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-all pr-2">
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
            </header>

            <main className="pt-24 pb-20">
                {/* Categories */}
                <div className="flex gap-2 px-4 mt-4 overflow-x-auto scrollbar-hide">
                    <PillButton active>All</PillButton>
                    <PillButton>Tech</PillButton>
                    <PillButton>Gaming</PillButton>
                    <PillButton>Music</PillButton>
                    <PillButton>Art</PillButton>
                    <PillButton>Sports</PillButton>
                </div>

                {/* Trending section */}
                <div className="px-4 mt-6">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <h2 className="font-semibold">Trending Communities</h2>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <GlassCard key={i} className="animate-pulse h-20" />
                            ))}
                        </div>
                    ) : communities.length === 0 ? (
                        <GlassCard className="text-center py-12">
                            <p className="text-muted-foreground">No communities found</p>
                            <p className="text-sm text-muted-foreground mt-2">
                                Be the first to create one!
                            </p>
                        </GlassCard>
                    ) : (
                        <div className="flex flex-col gap-6">
                            {communities.map((community) => (
                                <Link key={community.id} href={`/community/${community.slug}`} className="block">
                                    <GlassCard className="flex items-center gap-4 hover:bg-white/10 transition-colors">
                                        {community.avatar ? (
                                            <img
                                                src={community.avatar}
                                                alt={community.name}
                                                className="h-14 w-14 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center">
                                                <Users className="h-6 w-6 text-primary" />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold truncate">{community.name}</h3>
                                            <p className="text-sm text-muted-foreground truncate">
                                                {community.description || "No description"}
                                            </p>
                                            <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                                                <span>{community._count.members} members</span>
                                                <span>{community._count.threads} threads</span>
                                            </div>
                                        </div>
                                        <PillButton size="sm">Join</PillButton>
                                    </GlassCard>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}
