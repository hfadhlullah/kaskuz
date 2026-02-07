"use client"

import { useState, useEffect } from "react"
import { GlassCard } from "@/components/ui/glass-card"
import { ArrowLeft, Bell, Heart, MessageCircle, UserPlus, Check } from "lucide-react"
import Link from "next/link"
import { useUser } from "@clerk/nextjs"

interface Notification {
    id: string
    type: string
    message: string
    read: boolean
    createdAt: string
}

const typeIcons: Record<string, React.ReactNode> = {
    like: <Heart className="h-5 w-5 text-red-500" />,
    comment: <MessageCircle className="h-5 w-5 text-blue-500" />,
    follow: <UserPlus className="h-5 w-5 text-green-500" />,
    mention: <Bell className="h-5 w-5 text-yellow-500" />,
}

export default function NotificationsPage() {
    const { user } = useUser()
    const [notifications, setNotifications] = useState<Notification[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchNotifications() {
            try {
                const res = await fetch("/api/notifications")
                if (res.ok) {
                    const data = await res.json()
                    setNotifications(data.notifications || [])
                }
            } catch (error) {
                console.error("Failed to fetch notifications:", error)
            } finally {
                setLoading(false)
            }
        }

        if (user) {
            fetchNotifications()
        } else {
            setLoading(false)
        }
    }, [user])

    async function markAllAsRead() {
        try {
            const res = await fetch("/api/notifications", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({}),
            })
            if (res.ok) {
                setNotifications(notifications.map((n) => ({ ...n, read: true })))
            }
        } catch (error) {
            console.error("Failed to mark notifications as read:", error)
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <GlassCard className="text-center">
                    <p className="text-muted-foreground">Please sign in to view notifications</p>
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
                        <h1 className="font-semibold">Notifications</h1>
                    </div>
                    {notifications.some((n) => !n.read) && (
                        <button
                            onClick={markAllAsRead}
                            className="text-sm text-primary hover:underline flex items-center gap-1"
                        >
                            <Check className="h-4 w-4" />
                            Mark all read
                        </button>
                    )}
                </div>
            </header>

            {/* Content */}
            <div className="p-4 max-w-lg mx-auto space-y-2">
                {loading ? (
                    <div className="space-y-2">
                        {[1, 2, 3].map((i) => (
                            <GlassCard key={i} className="h-16 animate-pulse" />
                        ))}
                    </div>
                ) : notifications.length === 0 ? (
                    <GlassCard className="text-center py-12">
                        <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No notifications yet</p>
                        <p className="text-sm text-muted-foreground mt-2">
                            When someone interacts with you, you&apos;ll see it here
                        </p>
                    </GlassCard>
                ) : (
                    notifications.map((notification) => (
                        <GlassCard
                            key={notification.id}
                            className={`flex items-center gap-4 ${!notification.read ? "border-primary/50" : ""}`}
                        >
                            <div className="p-2 rounded-full bg-white/10">
                                {typeIcons[notification.type] || <Bell className="h-5 w-5" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className={`text-sm ${!notification.read ? "font-semibold" : ""}`}>
                                    {notification.message}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {new Date(notification.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            {!notification.read && (
                                <div className="w-2 h-2 rounded-full bg-primary" />
                            )}
                        </GlassCard>
                    ))
                )}
            </div>
        </div>
    )
}
