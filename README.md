# KasKuz 🚀

KasKuz is a modern, high-performance community platform designed with a sleek glassmorphism aesthetic. It combines the deep discussion capabilities of traditional forums with the dynamic engagement of modern social media.

![Glassmorphism Design](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop)

## ✨ Features

- **💎 Premium Glassmorphism UI**: Beautiful iOS-inspired design with heavy backdrop filters, vibrant gradients, and smooth micro-animations.
- **🏠 Dynamic Home Feed**: Smart "For You" and "Followed" feeds with real-time refresh.
- **💬 Advanced Forum System**: Support for threads, nested comments, image attachments, and location-based tagging.
- **👥 Communities**: Discover and join interest-based groups with custom banners and community-specific threads.
- **🔐 Robust Authentication**: Powered by Clerk for secure, frictionless login and multi-device sync.
- **📊 Engagement Logic**: Karma-based user reputation, upvote/downvote system, and bookmarks for saving content.
- **🔔 Interactive Notifications**: Real-time alerts for likes, comments, and new followers.
- **📱 Mobile-First Experience**: Fully responsive with an iOS-style persistent bottom navigation bar.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/)
- **Database**: [Prisma 7.2.0](https://www.prisma.io/) (PostgreSQL)
- **Authentication**: [Clerk](https://clerk.com/)
- **API**: Next.js Server Components & Route Handlers
- **Package Manager**: [Bun](https://bun.sh/)

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/kaskuz.git
cd kaskuz
```

### 2. Install dependencies
```bash
bun install
```

### 3. Environment Setup
Create a `.env` file based on `.env.example`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_key
DATABASE_URL=your_prisma_accelerate_url
CLERK_WEBHOOK_SECRET=your_webhook_secret
```

### 4. Database Setup
```bash
bunx prisma db push
bun run db:seed
```

### 5. Run Development Server
```bash
bunx prisma dev          # Start database
bun run dev              # Start app at localhost:3000
bunx prisma db seed      # Re-seed if needed
```

Open [http://localhost:3000](http://localhost:3000) to see KasKuz in action!

## 📦 Project Structure

```text
src/
├── app/             # Next.js App Router (Routes & Layouts)
├── components/      # UI & Glassmorphism Components
├── lib/             # Database Client & Shared Utils
└── api/             # Backend API Route Handlers
prisma/              # Database Schema & Seed Scripts
```

## 📄 License

This project is licensed under the MIT License.
