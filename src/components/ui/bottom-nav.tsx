"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Icon } from "@iconify/react"
import { motion } from "framer-motion"
import { useUser } from "@clerk/nextjs"
import { cn } from "@/lib/utils"

const navItems = [
    { href: "/", icon: "solar:home-2-linear", activeIcon: "solar:home-2-bold", label: "Home" },
    { href: "/explore", icon: "solar:compass-linear", activeIcon: "solar:compass-bold", label: "Explore" },
    { href: "/create", icon: "solar:add-circle-linear", activeIcon: "solar:add-circle-bold", label: "Create" },
    { href: "/notifications", icon: "solar:play-circle-linear", activeIcon: "solar:play-circle-bold", label: "Threads" }, // Using notifications path for now as placeholder or redirect
    { href: "/profile", icon: "solar:user-circle-linear", activeIcon: "solar:user-circle-bold", label: "Profile", isProfile: true },
]

export function BottomNav() {
    const pathname = usePathname()
    const { user } = useUser()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8 pointer-events-none">
            <div className="max-w-md mx-auto pointer-events-auto">
                <div className="relative flex items-center justify-between px-2 py-3 bg-black/60 backdrop-blur-2xl rounded-[32px] border border-white/10 shadow-2xl">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || (item.isProfile && pathname.startsWith("/profile"))

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="relative flex items-center justify-center w-14 h-14 transition-all active:scale-90 group"
                                aria-label={item.label}
                            >
                                {/* Active Indicator Background */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}

                                {/* Icon */}
                                <Icon
                                    icon={isActive ? item.activeIcon : item.icon}
                                    className={cn(
                                        "relative z-10 w-7 h-7 transition-colors duration-300",
                                        isActive ? "text-black" : "text-white/60 group-hover:text-white"
                                    )}
                                />
                            </Link>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}
