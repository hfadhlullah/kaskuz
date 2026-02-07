# Full-Stack Kaskuz-Style Community Application Development

Build a modern community platform using Next.js 14+ (App Router) that combines forum, community, and social media features with a cutting-edge Gen-Z aesthetic.

## Core Objective
Create a complete, production-ready community application called "KasKuz" with Next.js handling both frontend and backend, featuring glassmorphism UI design inspired by iOS 17+ design language.

## Technical Architecture

### Frontend Requirements
- **Framework**: Next.js 14+ with App Router and React Server Components
- **Styling**: Tailwind CSS with custom glassmorphism utilities
- **UI Components**: Implement backdrop-blur effects, gradient overlays, semi-transparent cards with border highlights
- **Animations**: Framer Motion for smooth transitions and micro-interactions
- **State Management**: React Context + Zustand for global state
- **Forms**: React Hook Form with Zod validation

### Backend Requirements
- **API Routes**: Next.js API routes in `/app/api` directory
- **Database**: Prisma ORM with PostgreSQL (provide schema models)
- **Authentication**: NextAuth.js with multiple providers (Google, GitHub, Email)
- **File Upload**: Integration for user avatars and post media
- **Real-time**: Consider Socket.io or Pusher integration for live updates

## Design System Specifications

### Glassmorphism Style Guide
- **Background**: Gradient meshes with blur effects (backdrop-blur-xl)
- **Cards**: `bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl`
- **Color Palette**: Vibrant gradients (purple-to-pink, blue-to-cyan transitions)
- **Typography**: Modern sans-serif (Inter, SF Pro Display), bold headings, clear hierarchy
- **Spacing**: Generous padding, floating elements, overlapping layers
- **Dark Mode**: Full support with adjusted opacity and blur values

### Visual Elements
- Floating action buttons with glow effects
- Smooth page transitions and skeleton loaders
- Avatar rings with gradient borders
- Interactive hover states with scale and blur transitions
- Bottom navigation for mobile (iOS-style)

## Feature Set Implementation

### 1. Forum System
- **Thread Creation**: Rich text editor (Tiptap or Lexical) with media embedding
- **Categories**: Hierarchical category structure with icons
- **Sorting**: Hot, New, Top, Controversial algorithms
- **Thread Views**: List view with preview cards using glassmorphism
- **Pagination**: Infinite scroll with virtualization for performance

### 2. Community Features
- **User Profiles**: Customizable bios, avatars, banners with blur effects
- **Following System**: Follow users and communities
- **Reputation**: Karma/points system with badges and achievements
- **Community Pages**: Create and manage sub-communities (like subreddits)
- **Moderation Tools**: Report, hide, pin, lock threads

### 3. Social Media Components
- **Feed**: Algorithmic + chronological feed options
- **Posts**: Text, images, polls, links with rich previews
- **Interactions**: Upvote/downvote, comments (nested threading), share, bookmark
- **Notifications**: Real-time notification system with badge indicators
- **Direct Messages**: Private messaging between users
- **Stories**: Temporary 24-hour posts (optional advanced feature)

## Database Schema Structure

Design Prisma models for:
- User (id, username, email, avatar, bio, createdAt)
- Community (id, name, description, members, category)
- Thread (id, title, content, authorId, communityId, upvotes, createdAt)
- Comment (id, content, authorId, threadId, parentId, upvotes)
- Notification (id, userId, type, content, read, createdAt)
- Follow (userId, targetId, type)

## File Structure

```
/app
  /api
    /auth
    /threads
    /communities
    /users
  /(main)
    /page.tsx (feed)
    /thread/[id]
    /community/[slug]
    /profile/[username]
  /components
    /ui (glassmorphic components)
    /features (forum-specific)
  /lib
    /prisma
    /utils
/prisma
  schema.prisma
```

## Technical Implementation Checklist

1. **Setup**: Initialize Next.js project with TypeScript, configure Tailwind with glassmorphism presets
2. **Authentication**: Implement NextAuth.js with session management
3. **Database**: Design and migrate Prisma schema
4. **API Layer**: Build RESTful API routes for all CRUD operations
5. **UI Components**: Create reusable glassmorphic component library
6. **Core Pages**: Implement home feed, thread view, community pages, profile pages
7. **Interactions**: Add upvoting, commenting, following functionality
8. **Real-time**: Integrate WebSocket or polling for notifications
9. **Optimization**: Image optimization, code splitting, caching strategies
10. **Deployment**: Vercel deployment configuration

## Quality Standards

- **Performance**: Lighthouse score 90+ for all metrics
- **Accessibility**: WCAG 2.1 AA compliant
- **Responsive**: Mobile-first design, works flawlessly 320px-4K
- **SEO**: Proper meta tags, Open Graph, structured data
- **Security**: Input validation, CSRF protection, rate limiting
- **Code Quality**: TypeScript strict mode, ESLint, Prettier configured

## Deliverables

Provide complete, working code including:
1. Full project setup with all dependencies
2. Complete component library with glassmorphism styling
3. All API routes with error handling
4. Database schema and seed data
5. README with setup instructions and feature documentation
6. Environment variables template