# KasKuz Project Documentation

> **A modern, glassmorphism-styled community platform combining forum discussions, social media interactions, and community building for the Gen-Z generation.**

---

## Project Overview

### Description

KasKuz is a next-generation community platform that unifies the best elements of traditional forums (like Reddit/Kaskus), modern social media (like Twitter/X), and community-building tools (like Discord). Built with cutting-edge web technologies and featuring a distinctive Twitter-inspired blue aesthetic with glassmorphism UI design.

### Purpose

- **Unify fragmented communities** into a single, cohesive platform
- **Attract Gen-Z users** with modern, visually stunning design
- **Enable real-time engagement** through live notifications and messaging
- **Empower community managers** with comprehensive moderation tools

### Target Audience

| Segment | Description |
|---------|-------------|
| Gen-Z Users (18-25) | Digital natives seeking modern, mobile-first experiences |
| Content Creators | Building and growing engaged audiences |
| Community Managers | Managing and moderating online communities |
| Casual Browsers | Discovering interesting content and communities |

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14+ | Full-stack framework with App Router |
| **React** | 18+ | UI component library |
| **TypeScript** | 5+ | Type-safe development |
| **Tailwind CSS** | 3.4+ | Utility-first styling |
| **shadcn/ui** | Latest | Component library (customized) |
| **Framer Motion** | 10+ | Animations and transitions |
| **Zustand** | 4+ | Global state management |
| **React Hook Form** | 7+ | Form handling |
| **Zod** | 3+ | Schema validation |
| **Tiptap/Lexical** | Latest | Rich text editor |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js API Routes** | 14+ | RESTful API endpoints |
| **Prisma** | 5+ | Type-safe ORM |
| **PostgreSQL** | 15+ | Primary database |
| **NextAuth.js** | 4+ | Authentication |
| **Socket.io / Pusher** | Latest | Real-time updates |

### DevOps & Tooling

| Technology | Purpose |
|------------|---------|
| **Vercel** | Deployment platform |
| **ESLint** | Code linting |
| **Prettier** | Code formatting |
| **Bun/pnpm** | Package manager |
| **Git** | Version control |

---

## Project Structure

```
kaskuz/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/               # Authentication endpoints
│   │   ├── threads/            # Thread CRUD
│   │   ├── communities/        # Community management
│   │   ├── users/              # User profiles
│   │   └── notifications/      # Real-time notifications
│   ├── (main)/                 # Main app routes
│   │   ├── page.tsx            # Home feed
│   │   ├── thread/[id]/        # Thread detail
│   │   ├── community/[slug]/   # Community page
│   │   └── profile/[username]/ # User profile
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # shadcn/ui components (customized)
│   │   ├── avatar.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── glass-card.tsx      # Custom glassmorphism
│   │   ├── pill-button.tsx     # Custom pill buttons
│   │   └── bottom-nav.tsx      # Mobile navigation
│   └── features/               # Feature-specific components
│       ├── thread-card.tsx
│       ├── comment-thread.tsx
│       ├── profile-header.tsx
│       └── community-header.tsx
├── lib/
│   ├── prisma.ts               # Prisma client
│   ├── auth.ts                 # NextAuth config
│   └── utils.ts                # Utility functions
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Seed data
├── prompter/                   # Project documentation
│   ├── project.md              # This file
│   └── kaskuz/
│       ├── product-brief.md    # Executive summary
│       ├── prd.md              # Product requirements
│       ├── design-system.md    # Design documentation
│       └── index.css           # Design tokens
├── public/                     # Static assets
├── styles/                     # Additional styles
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Conventions & Standards

### Code Style

| Convention | Standard |
|------------|----------|
| **Language** | TypeScript strict mode |
| **Components** | Functional components with hooks |
| **Styling** | Tailwind CSS utilities, CSS variables for tokens |
| **Naming** | camelCase for functions, PascalCase for components |
| **Files** | kebab-case for files, PascalCase for component files |

### Component Architecture

```tsx
// Component structure pattern
import { cn } from "@/lib/utils"

interface ComponentProps {
  variant?: "default" | "secondary"
  children: React.ReactNode
  className?: string
}

export function Component({ 
  variant = "default", 
  children, 
  className 
}: ComponentProps) {
  return (
    <div className={cn(
      "base-styles",
      variant === "secondary" && "secondary-styles",
      className
    )}>
      {children}
    </div>
  )
}
```

### Git Conventions

| Type | Description |
|------|-------------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation changes |
| `style:` | Code style changes (formatting) |
| `refactor:` | Code refactoring |
| `test:` | Adding/updating tests |
| `chore:` | Maintenance tasks |

**Example:** `feat(threads): add nested comment threading`

### API Conventions

- RESTful endpoints under `/api/*`
- JSON request/response bodies
- HTTP status codes for responses
- Error format: `{ error: string, code?: string }`

### Database Conventions

- Table names: `snake_case`, plural (e.g., `threads`, `comments`)
- Primary keys: `id` (auto-increment or UUID)
- Timestamps: `created_at`, `updated_at`
- Soft deletes: `deleted_at` (nullable)
- Foreign keys: `{table}_id` (e.g., `user_id`, `community_id`)

---

## Design System Reference

### Color Tokens

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--primary` | `#1E9DF1` | `#1C9CF0` | Brand blue, buttons, links |
| `--background` | `#FFFFFF` | `#000000` | Page background |
| `--card` | `#F7F8F8` | `#17181C` | Cards, elevated surfaces |
| `--destructive` | `#F4212E` | `#F4212E` | Errors, delete actions |
| `--muted-foreground` | `#0F1419` | `#72767A` | Secondary text |

### Typography

| Token | Value |
|-------|-------|
| `--font-sans` | `Open Sans, sans-serif` |
| `--font-serif` | `Georgia, serif` |
| `--font-mono` | `Menlo, monospace` |

### Spacing & Radius

| Token | Value |
|-------|-------|
| `--spacing` | `0.25rem` (4px base unit) |
| `--radius` | `1.3rem` (20.8px) |

**Full design system:** See [`prompter/kaskuz/design-system.md`](./kaskuz/design-system.md)

---

## Key Features (MVP 1)

### Core Features

| Feature | Status | Priority |
|---------|--------|----------|
| Multi-provider Authentication | 🔲 | P0 |
| Thread Creation (Rich Text) | 🔲 | P0 |
| Nested Comment System | 🔲 | P0 |
| Community Creation | 🔲 | P0 |
| Home Feed (Algorithmic) | 🔲 | P0 |
| Upvote/Downvote System | 🔲 | P0 |
| Real-time Notifications | 🔲 | P1 |
| User Profiles | 🔲 | P0 |
| Follow Users/Communities | 🔲 | P0 |
| Basic Moderation Tools | 🔲 | P1 |

### UI Features

| Feature | Status | Priority |
|---------|--------|----------|
| Glassmorphism Design | 🔲 | P0 |
| Dark/Light Theme | 🔲 | P0 |
| Mobile-First Responsive | 🔲 | P0 |
| iOS-style Bottom Nav | 🔲 | P0 |
| Skeleton Loaders | 🔲 | P1 |
| Micro-animations | 🔲 | P1 |

---

## Database Schema

### Core Models

```prisma
model User {
  id            String    @id @default(cuid())
  username      String    @unique
  email         String    @unique
  avatar        String?
  bio           String?
  banner        String?
  karma         Int       @default(0)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  threads       Thread[]
  comments      Comment[]
  communities   CommunityMember[]
  followers     Follow[]  @relation("following")
  following     Follow[]  @relation("follower")
}

model Community {
  id          String    @id @default(cuid())
  name        String    @unique
  slug        String    @unique
  description String?
  avatar      String?
  banner      String?
  category    String?
  createdAt   DateTime  @default(now())
  
  threads     Thread[]
  members     CommunityMember[]
}

model Thread {
  id          String    @id @default(cuid())
  title       String
  content     String
  authorId    String
  communityId String
  upvotes     Int       @default(0)
  downvotes   Int       @default(0)
  isPinned    Boolean   @default(false)
  isLocked    Boolean   @default(false)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  author      User      @relation(fields: [authorId], references: [id])
  community   Community @relation(fields: [communityId], references: [id])
  comments    Comment[]
}

model Comment {
  id        String    @id @default(cuid())
  content   String
  authorId  String
  threadId  String
  parentId  String?
  upvotes   Int       @default(0)
  downvotes Int       @default(0)
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  
  author    User      @relation(fields: [authorId], references: [id])
  thread    Thread    @relation(fields: [threadId], references: [id])
  parent    Comment?  @relation("replies", fields: [parentId], references: [id])
  replies   Comment[] @relation("replies")
}
```

---

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/kaskuz"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"

# Real-time (optional)
PUSHER_APP_ID="your-pusher-app-id"
PUSHER_KEY="your-pusher-key"
PUSHER_SECRET="your-pusher-secret"
PUSHER_CLUSTER="your-cluster"
```

---

## Related Documents

| Document | Path | Description |
|----------|------|-------------|
| Product Brief | `prompter/kaskuz/product-brief.md` | Executive summary |
| PRD | `prompter/kaskuz/prd.md` | Full requirements & user stories |
| Design System | `prompter/kaskuz/design-system.md` | UI components & tokens |
| CSS Tokens | `prompter/kaskuz/index.css` | CSS custom properties |
| Requirements | `requirements.md` | Original tech requirements |

---

*Last updated: February 7, 2026*
