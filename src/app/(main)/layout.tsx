import { BottomNav } from "@/components/ui/bottom-nav"

export default function MainLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-background pb-20 md:pb-0">
            {children}
            <BottomNav />
        </div>
    )
}
