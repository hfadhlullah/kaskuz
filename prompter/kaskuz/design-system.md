# KasKuz Design System

> A modern, dark-themed design system with glassmorphism aesthetics built on shadcn/ui

---

## Overview

KasKuz uses a **dark-first** design with glassmorphism effects, inspired by iOS 17+ design language. The system is built on **shadcn/ui** components, customized for our distinctive visual identity.

### Design Principles

| Principle | Description |
|-----------|-------------|
| **Dark & Immersive** | Dark backgrounds let content shine with vibrant imagery |
| **Glassmorphism** | Semi-transparent layers with blur create depth |
| **Content-First** | Full-bleed media, minimal chrome |
| **Motion** | Smooth, purposeful animations enhance UX |
| **Accessible** | WCAG 2.1 AA compliant with proper contrast |

---

## Design Tokens

> **Reference:** All tokens are defined in [`index.css`](./index.css)

### Color Palette

The color system uses a **Twitter-inspired blue** (`#1C9CF0`) as the primary accent, with full light and dark theme support.

```css
/* Light Theme (default) */
:root {
  --background: rgb(255, 255, 255);
  --foreground: rgb(15, 20, 25);
  --card: rgb(247, 248, 248);
  --card-foreground: rgb(15, 20, 25);
  --popover: rgb(255, 255, 255);
  --popover-foreground: rgb(15, 20, 25);
  --primary: rgb(30, 157, 241);           /* #1E9DF1 - Brand blue */
  --primary-foreground: rgb(255, 255, 255);
  --secondary: rgb(15, 20, 25);
  --secondary-foreground: rgb(255, 255, 255);
  --muted: rgb(229, 229, 230);
  --muted-foreground: rgb(15, 20, 25);
  --accent: rgb(227, 236, 246);
  --accent-foreground: rgb(30, 157, 241);
  --destructive: rgb(244, 33, 46);        /* #F4212E - Error red */
  --destructive-foreground: rgb(255, 255, 255);
  --border: rgb(225, 234, 239);
  --input: rgb(247, 249, 250);
  --ring: rgb(29, 161, 242);
}

/* Dark Theme */
.dark {
  --background: rgb(0, 0, 0);
  --foreground: rgb(231, 233, 234);
  --card: rgb(23, 24, 28);
  --card-foreground: rgb(217, 217, 217);
  --popover: rgb(0, 0, 0);
  --popover-foreground: rgb(231, 233, 234);
  --primary: rgb(28, 156, 240);           /* #1C9CF0 - Brand blue */
  --primary-foreground: rgb(255, 255, 255);
  --secondary: rgb(240, 243, 244);
  --secondary-foreground: rgb(15, 20, 25);
  --muted: rgb(24, 24, 24);
  --muted-foreground: rgb(114, 118, 122);
  --accent: rgb(6, 22, 34);
  --accent-foreground: rgb(28, 156, 240);
  --destructive: rgb(244, 33, 46);
  --destructive-foreground: rgb(255, 255, 255);
  --border: rgb(36, 38, 40);
  --input: rgb(34, 48, 60);
  --ring: rgb(29, 161, 242);
}
```

### Color Reference Table

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--primary` | `#1E9DF1` | `#1C9CF0` | Buttons, links, active states |
| `--background` | `#FFFFFF` | `#000000` | Page background |
| `--card` | `#F7F8F8` | `#17181C` | Cards, elevated surfaces |
| `--destructive` | `#F4212E` | `#F4212E` | Errors, delete actions |
| `--border` | `#E1EAEF` | `#242628` | Dividers, outlines |
| `--muted-foreground` | `#0F1419` | `#72767A` | Secondary text |

### Chart Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--chart-1` | `#1E9DF1` | Primary data series |
| `--chart-2` | `#00B87A` | Success/positive trends |
| `--chart-3` | `#F7B928` | Warning/attention |
| `--chart-4` | `#17BF63` | Secondary success |
| `--chart-5` | `#E0245E` | Negative trends |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-sans` | `Open Sans, sans-serif` | Body text, UI elements |
| `--font-serif` | `Georgia, serif` | Long-form content |
| `--font-mono` | `Menlo, monospace` | Code, technical content |

### Spacing & Radius

```css
--spacing: 0.25rem;           /* Base unit: 4px */
--radius: 1.3rem;             /* 20.8px - Rounded corners */
--radius-sm: calc(var(--radius) - 4px);
--radius-md: calc(var(--radius) - 2px);
--radius-lg: var(--radius);
--radius-xl: calc(var(--radius) + 4px);
```

### Shadows

Shadows use the primary blue color for subtle glow effects:

```css
--shadow-color: rgba(29, 161, 242, 0.15);  /* Light theme */
--shadow-color: rgba(29, 161, 242, 0.25);  /* Dark theme */

--shadow-2xs: 0px 2px 0px 0px hsl(202.8 89.1% 53.1% / 0.00);
--shadow-xs: 0px 2px 0px 0px hsl(202.8 89.1% 53.1% / 0.00);
--shadow-sm: 0px 2px 0px 0px hsl(...), 0px 1px 2px -1px hsl(...);
--shadow-md: 0px 2px 0px 0px hsl(...), 0px 2px 4px -1px hsl(...);
--shadow-lg: 0px 2px 0px 0px hsl(...), 0px 4px 6px -1px hsl(...);
--shadow-xl: 0px 2px 0px 0px hsl(...), 0px 8px 10px -1px hsl(...);
```

### Sidebar Tokens

| Token | Light | Dark |
|-------|-------|------|
| `--sidebar` | `#F7F8F8` | `#17181C` |
| `--sidebar-foreground` | `#0F1419` | `#D9D9D9` |
| `--sidebar-primary` | `#1E9DF1` | `#1DA1F2` |
| `--sidebar-accent` | `#E3ECF6` | `#061622` |
| `--sidebar-border` | `#E1E8ED` | `#38444D` |

### Glassmorphism Effects

```css
/* Glass card effect */
.glass {
  background: rgba(var(--card), 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
}

/* Heavy blur for overlays */
.glass-heavy {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(40px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

## Core Components

### GlassCard

The primary container for content sections.

```tsx
// components/ui/glass-card.tsx
import { cn } from "@/lib/utils"

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "heavy" | "solid"
}

export function GlassCard({ 
  className, 
  variant = "default", 
  ...props 
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4",
        variant === "default" && "bg-white/5 backdrop-blur-xl border border-white/10",
        variant === "heavy" && "bg-black/60 backdrop-blur-2xl border border-white/20",
        variant === "solid" && "bg-card border border-border",
        className
      )}
      {...props}
    />
  )
}
```

### PillButton

Pill-shaped buttons and tabs used for filters and actions.

```tsx
// components/ui/pill-button.tsx
import { cn } from "@/lib/utils"
import { ButtonHTMLAttributes, forwardRef } from "react"

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  size?: "sm" | "md"
}

export const PillButton = forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, active, size = "md", children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "rounded-full font-medium transition-all duration-200",
        size === "sm" && "px-3 py-1 text-xs",
        size === "md" && "px-4 py-2 text-sm",
        active 
          ? "bg-white text-black" 
          : "bg-white/10 text-white hover:bg-white/20",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
)
```

### Avatar

User avatars with optional gradient ring.

```tsx
// components/ui/avatar.tsx (extended from shadcn)
import { Avatar as ShadAvatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface UserAvatarProps {
  src?: string
  fallback: string
  size?: "sm" | "md" | "lg" | "xl"
  ring?: boolean
  online?: boolean
}

const sizeClasses = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
  xl: "h-20 w-20"
}

export function UserAvatar({ src, fallback, size = "md", ring, online }: UserAvatarProps) {
  return (
    <div className="relative">
      <div className={cn(
        ring && "p-0.5 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"
      )}>
        <ShadAvatar className={cn(sizeClasses[size], ring && "border-2 border-background")}>
          <AvatarImage src={src} />
          <AvatarFallback className="bg-muted text-muted-foreground">
            {fallback}
          </AvatarFallback>
        </ShadAvatar>
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
      )}
    </div>
  )
}
```

### BottomNav

iOS-style bottom navigation for mobile.

```tsx
// components/ui/bottom-nav.tsx
import { cn } from "@/lib/utils"
import { Home, Camera, Plus, Video, User } from "lucide-react"

interface NavItem {
  icon: React.ReactNode
  label: string
  href: string
  active?: boolean
}

export function BottomNav({ items }: { items: NavItem[] }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-heavy safe-area-pb">
      <div className="flex items-center justify-around h-16 px-4">
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-colors",
              item.active ? "text-white" : "text-white/50 hover:text-white/80"
            )}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </nav>
  )
}

// Usage with center "create" button
export function BottomNavWithCreate() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-heavy safe-area-pb">
      <div className="flex items-center justify-around h-16 px-4">
        <NavIcon icon={<Home />} active />
        <NavIcon icon={<Camera />} />
        <button className="flex items-center justify-center h-12 w-12 rounded-full bg-white text-black -mt-4 shadow-lg">
          <Plus className="h-6 w-6" />
        </button>
        <NavIcon icon={<Video />} />
        <NavIcon icon={<User />} />
      </div>
    </nav>
  )
}
```

### ThreadCard

Card for displaying thread previews in feeds.

```tsx
// components/thread-card.tsx
import { GlassCard } from "@/components/ui/glass-card"
import { UserAvatar } from "@/components/ui/avatar"
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react"

interface ThreadCardProps {
  author: { name: string; username: string; avatar?: string }
  content: string
  image?: string
  stats: { likes: number; comments: number; shares: number }
  location?: string
}

export function ThreadCard({ author, content, image, stats, location }: ThreadCardProps) {
  return (
    <GlassCard className="overflow-hidden">
      {image && (
        <div className="relative -mx-4 -mt-4 mb-4 aspect-[4/5] overflow-hidden">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>
      )}
      
      <div className="flex items-start gap-3">
        <UserAvatar src={author.avatar} fallback={author.name[0]} ring />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{author.name}</span>
            {location && (
              <span className="text-xs text-muted-foreground">📍 {location}</span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{content}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
        <ActionButton icon={<Heart />} count={stats.likes} />
        <ActionButton icon={<MessageCircle />} count={stats.comments} />
        <ActionButton icon={<Share2 />} count={stats.shares} />
        <ActionButton icon={<Bookmark />} />
      </div>
    </GlassCard>
  )
}

function ActionButton({ icon, count }: { icon: React.ReactNode; count?: number }) {
  return (
    <button className="flex items-center gap-1.5 text-white/60 hover:text-white transition-colors">
      {icon}
      {count !== undefined && <span className="text-xs">{formatCount(count)}</span>}
    </button>
  )
}
```

### ProfileHeader

User profile header with banner and stats.

```tsx
// components/profile-header.tsx
import { UserAvatar } from "@/components/ui/avatar"
import { PillButton } from "@/components/ui/pill-button"

interface ProfileHeaderProps {
  user: {
    name: string
    username: string
    avatar?: string
    banner?: string
    bio: string
    followers: number
    following: number
  }
  isOwnProfile?: boolean
}

export function ProfileHeader({ user, isOwnProfile }: ProfileHeaderProps) {
  return (
    <div className="relative">
      {/* Banner with blur overlay */}
      <div className="h-64 overflow-hidden">
        <img 
          src={user.banner} 
          alt="" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>
      
      {/* Profile info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
            <p className="text-muted-foreground">@{user.username}</p>
          </div>
          {!isOwnProfile && (
            <PillButton className="bg-primary text-white hover:bg-primary/90">
              Follow
            </PillButton>
          )}
        </div>
        
        <p className="mt-3 text-sm text-white/80">{user.bio}</p>
        
        {/* Stats */}
        <div className="flex gap-6 mt-4">
          <StatGroup 
            avatars={[/* ... */]} 
            count={user.followers} 
            label="followers" 
          />
          <StatGroup 
            avatars={[/* ... */]} 
            count={user.following} 
            label="following" 
          />
        </div>
      </div>
    </div>
  )
}
```

---

## Patterns

### Feed Layout

Full-screen immersive content with overlay UI.

```tsx
// layouts/feed-layout.tsx
export function FeedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Floating header */}
      <header className="fixed top-0 left-0 right-0 z-50 safe-area-pt">
        <div className="flex items-center justify-between p-4">
          <button className="p-2 rounded-full glass">
            <Bell className="h-5 w-5" />
          </button>
          <div className="flex gap-1">
            <PillButton active>For You</PillButton>
            <PillButton>Followed</PillButton>
          </div>
          <button className="p-2 rounded-full glass">
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </header>
      
      {/* Content */}
      <main className="pt-20">
        {children}
      </main>
      
      {/* Bottom nav */}
      <BottomNavWithCreate />
    </div>
  )
}
```

### Community Page Layout

Header with member avatars, tabs for content sections.

```tsx
// layouts/community-layout.tsx
export function CommunityLayout({ 
  community,
  children 
}: { 
  community: Community
  children: React.ReactNode 
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 glass-heavy">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">{community.name}</h1>
          <div className="flex gap-2">
            <button className="p-2"><Heart /></button>
            <button className="p-2"><Send /></button>
          </div>
        </div>
        
        {/* Member avatars row */}
        <div className="flex gap-4 px-4 pb-4 overflow-x-auto scrollbar-hide">
          {community.members.slice(0, 6).map(member => (
            <div key={member.id} className="flex flex-col items-center gap-1">
              <UserAvatar src={member.avatar} fallback={member.name[0]} size="lg" ring />
              <span className="text-xs text-muted-foreground">{member.name}</span>
            </div>
          ))}
        </div>
      </header>
      
      <main className="pb-20">
        {children}
      </main>
      
      <BottomNav items={[/* ... */]} />
    </div>
  )
}
```

---

## Tailwind Configuration

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["SF Pro Display", "Inter", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "scale-in": "scaleIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
```

---

## Accessibility

| Requirement | Implementation |
|-------------|----------------|
| Color Contrast | All text meets 4.5:1 ratio minimum |
| Focus States | Visible focus rings using `--ring` token |
| Touch Targets | Minimum 44x44px for all interactive elements |
| Motion | `prefers-reduced-motion` respected |
| Screen Reader | Proper ARIA labels on icons and buttons |

---

## File Structure

```
src/
├── components/
│   ├── ui/           # shadcn components (customized)
│   │   ├── avatar.tsx
│   │   ├── button.tsx
│   │   ├── glass-card.tsx
│   │   ├── pill-button.tsx
│   │   └── bottom-nav.tsx
│   ├── thread-card.tsx
│   ├── profile-header.tsx
│   └── community-header.tsx
├── layouts/
│   ├── feed-layout.tsx
│   └── community-layout.tsx
├── styles/
│   └── globals.css
└── lib/
    └── utils.ts
```

---

*Design System v1.0 | February 2026*
