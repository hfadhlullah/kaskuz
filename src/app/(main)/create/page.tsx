"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { GlassCard } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, ImagePlus, MapPin, Hash, X } from "lucide-react"
import Link from "next/link"
import { useUser } from "@clerk/nextjs"

interface Community {
    id: string
    name: string
    slug: string
}

export default function CreatePage() {
    const router = useRouter()
    const { user } = useUser()
    const [communities, setCommunities] = useState<Community[]>([])
    const [loading, setLoading] = useState(false)

    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [communityId, setCommunityId] = useState("")
    const [image, setImage] = useState("")
    const [location, setLocation] = useState("")
    const [hashtags, setHashtags] = useState<string[]>([])
    const [newHashtag, setNewHashtag] = useState("")

    useEffect(() => {
        async function fetchCommunities() {
            try {
                const res = await fetch("/api/communities")
                if (res.ok) {
                    const data = await res.json()
                    setCommunities(data)
                    if (data.length > 0) {
                        setCommunityId(data[0].id)
                    }
                }
            } catch (error) {
                console.error("Failed to fetch communities:", error)
            }
        }

        fetchCommunities()
    }, [])

    function addHashtag() {
        if (newHashtag.trim() && !hashtags.includes(newHashtag.trim())) {
            setHashtags([...hashtags, newHashtag.trim()])
            setNewHashtag("")
        }
    }

    function removeHashtag(tag: string) {
        setHashtags(hashtags.filter((t) => t !== tag))
    }

    async function handleSubmit() {
        if (!title.trim() || !content.trim() || !communityId) return

        setLoading(true)
        try {
            const res = await fetch("/api/threads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    content,
                    communityId,
                    image: image || undefined,
                    location: location || undefined,
                    hashtags: hashtags.length > 0 ? hashtags : undefined,
                }),
            })

            if (res.ok) {
                const thread = await res.json()
                router.push(`/thread/${thread.id}`)
            } else {
                const error = await res.json()
                alert(error.error || "Failed to create thread")
            }
        } catch (error) {
            console.error("Failed to create thread:", error)
            alert("Failed to create thread")
        } finally {
            setLoading(false)
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <GlassCard className="text-center">
                    <p className="text-muted-foreground">Please sign in to create a thread</p>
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
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <h1 className="font-semibold">Create Thread</h1>
                    </div>
                    <Button
                        onClick={handleSubmit}
                        disabled={!title.trim() || !content.trim() || !communityId || loading}
                    >
                        {loading ? "Posting..." : "Post"}
                    </Button>
                </div>
            </header>

            {/* Form */}
            <div className="p-4 max-w-lg mx-auto space-y-4">
                {/* Community select */}
                <GlassCard>
                    <label className="text-sm text-muted-foreground">Community</label>
                    {communities.length > 0 ? (
                        <select
                            value={communityId}
                            onChange={(e) => setCommunityId(e.target.value)}
                            className="w-full mt-2 p-2 bg-card border border-border rounded-lg text-foreground"
                        >
                            {communities.map((community) => (
                                <option key={community.id} value={community.id}>
                                    {community.name}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <div className="mt-2 text-sm text-destructive">
                            No communities found. Please contact an admin or create a community first.
                        </div>
                    )}
                </GlassCard>

                {/* Title */}
                <GlassCard>
                    <Input
                        placeholder="Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-lg font-semibold border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                </GlassCard>

                {/* Content */}
                <GlassCard>
                    <textarea
                        placeholder="What's on your mind?"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={6}
                        className="w-full bg-transparent border-0 resize-none focus:outline-none text-foreground placeholder:text-muted-foreground"
                    />
                </GlassCard>

                {/* Image URL */}
                <GlassCard className="flex items-center gap-3">
                    <ImagePlus className="h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Image URL (optional)"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                </GlassCard>

                {/* Location */}
                <GlassCard className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Location (optional)"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                </GlassCard>

                {/* Hashtags */}
                <GlassCard>
                    <div className="flex items-center gap-3 mb-3">
                        <Hash className="h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Add hashtag"
                            value={newHashtag}
                            onChange={(e) => setNewHashtag(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addHashtag())}
                            className="flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                        />
                        <Button size="sm" variant="ghost" onClick={addHashtag}>
                            Add
                        </Button>
                    </div>
                    {hashtags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {hashtags.map((tag) => (
                                <span
                                    key={tag}
                                    className="inline-flex items-center gap-1 px-2 py-1 bg-primary/20 text-primary text-sm rounded-full"
                                >
                                    #{tag}
                                    <button onClick={() => removeHashtag(tag)} className="hover:text-destructive">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </GlassCard>
            </div>
        </div>
    )
}
