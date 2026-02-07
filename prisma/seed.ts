import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required")
}

// For Prisma 7 with prisma dev, we need to use the appropriate initialization
let prisma: PrismaClient

if (connectionString.startsWith("prisma+postgres://")) {
  prisma = new PrismaClient({ accelerateUrl: connectionString })
} else {
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  prisma = new PrismaClient({ adapter })
}

async function main() {
  console.log("🌱 Seeding database...")

  // Create demo users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { username: "stefany" },
      update: {},
      create: {
        clerkId: "demo_stefany",
        username: "stefany",
        email: "stefany@demo.com",
        name: "Stefany Hills",
        bio: "Digital creator & lifestyle enthusiast ✨",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
        karma: 15420,
      },
    }),
    prisma.user.upsert({
      where: { username: "alexdev" },
      update: {},
      create: {
        clerkId: "demo_alexdev",
        username: "alexdev",
        email: "alex@demo.com",
        name: "Alex Developer",
        bio: "Full-stack dev | Open source contributor | Coffee addict ☕",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        karma: 8234,
      },
    }),
    prisma.user.upsert({
      where: { username: "katejackson" },
      update: {},
      create: {
        clerkId: "demo_kate",
        username: "katejackson",
        email: "kate@demo.com",
        name: "Kate Jackson",
        bio: "Fashion & beauty creator 💄 NYC based",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80",
        karma: 25890,
      },
    }),
  ])

  console.log(`✅ Created ${users.length} users`)

  // Create demo communities
  const communities = await Promise.all([
    prisma.community.upsert({
      where: { slug: "tech-talk" },
      update: {},
      create: {
        name: "Tech Talk",
        slug: "tech-talk",
        description: "Discuss the latest in technology, programming, and startups",
        category: "Technology",
        avatar: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&q=80",
      },
    }),
    prisma.community.upsert({
      where: { slug: "lifestyle" },
      update: {},
      create: {
        name: "Lifestyle",
        slug: "lifestyle",
        description: "Share your daily life, hobbies, and interests",
        category: "Lifestyle",
        avatar: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=200&q=80",
      },
    }),
    prisma.community.upsert({
      where: { slug: "gaming" },
      update: {},
      create: {
        name: "Gaming Hub",
        slug: "gaming",
        description: "For gamers by gamers 🎮",
        category: "Gaming",
        avatar: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=200&q=80",
      },
    }),
    prisma.community.upsert({
      where: { slug: "music-vibes" },
      update: {},
      create: {
        name: "Music Vibes",
        slug: "music-vibes",
        description: "Share your favorite tracks and discover new music",
        category: "Music",
        avatar: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&q=80",
      },
    }),
  ])

  console.log(`✅ Created ${communities.length} communities`)

  // Add members to communities
  for (const user of users) {
    for (const community of communities) {
      await prisma.communityMember.upsert({
        where: {
          userId_communityId: {
            userId: user.id,
            communityId: community.id,
          },
        },
        update: {},
        create: {
          userId: user.id,
          communityId: community.id,
          role: user.username === "stefany" ? "owner" : "member",
        },
      })
    }
  }

  console.log("✅ Added community members")

  // Create demo threads
  const threads = await Promise.all([
    prisma.thread.create({
      data: {
        title: "Just shipped a new feature! 🚀",
        content:
          "After weeks of work, I finally shipped the new authentication system using Clerk. The DX is incredible - highly recommend for any Next.js project!",
        authorId: users[1].id,
        communityId: communities[0].id,
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      },
    }),
    prisma.thread.create({
      data: {
        title: "My morning routine for productivity",
        content:
          "Started implementing a new morning routine and my productivity has skyrocketed! Wake up at 5am, 30min workout, cold shower, then deep work. What's your morning routine?",
        authorId: users[0].id,
        communityId: communities[1].id,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
        location: "Los Angeles, CA",
      },
    }),
    prisma.thread.create({
      data: {
        title: "Campaign launch day! 🎉",
        content:
          "My new campaign just launched! Check it out and let me know what you think. So grateful for all the support!",
        authorId: users[2].id,
        communityId: communities[1].id,
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
        location: "NY, New York",
      },
    }),
    prisma.thread.create({
      data: {
        title: "Best gaming setup of 2026?",
        content:
          "Looking to upgrade my setup. What's everyone running? Interested in both PC and console recommendations. Budget around $3k.",
        authorId: users[1].id,
        communityId: communities[2].id,
      },
    }),
    prisma.thread.create({
      data: {
        title: "Discovering new music genres",
        content:
          "I've been exploring lo-fi hip hop lately and it's perfect for coding. Drop your favorite playlists below! 🎵",
        authorId: users[0].id,
        communityId: communities[3].id,
      },
    }),
  ])

  console.log(`✅ Created ${threads.length} threads`)

  // Create demo comments
  await prisma.comment.createMany({
    data: [
      {
        content: "This is amazing! Clerk is definitely the way to go for auth.",
        authorId: users[0].id,
        threadId: threads[0].id,
      },
      {
        content: "How long did the integration take?",
        authorId: users[2].id,
        threadId: threads[0].id,
      },
      {
        content: "Love the 5am club! Been doing it for 3 months now.",
        authorId: users[1].id,
        threadId: threads[1].id,
      },
      {
        content: "Congrats on the launch! The photos look incredible 📸",
        authorId: users[0].id,
        threadId: threads[2].id,
      },
    ],
  })

  console.log("✅ Created demo comments")

  // Create demo votes
  for (const thread of threads) {
    for (const user of users) {
      await prisma.vote.create({
        data: {
          userId: user.id,
          threadId: thread.id,
          value: Math.random() > 0.2 ? 1 : -1,
        },
      })
    }
  }

  console.log("✅ Created demo votes")

  // Create demo follows
  await prisma.follow.createMany({
    skipDuplicates: true,
    data: [
      { followerId: users[0].id, followingId: users[1].id },
      { followerId: users[0].id, followingId: users[2].id },
      { followerId: users[1].id, followingId: users[0].id },
      { followerId: users[2].id, followingId: users[0].id },
    ],
  })

  console.log("✅ Created demo follows")

  // Create hashtags
  const hashtags = await Promise.all([
    prisma.hashtag.upsert({
      where: { name: "nextjs" },
      update: {},
      create: { name: "nextjs" },
    }),
    prisma.hashtag.upsert({
      where: { name: "webdev" },
      update: {},
      create: { name: "webdev" },
    }),
    prisma.hashtag.upsert({
      where: { name: "lifestyle" },
      update: {},
      create: { name: "lifestyle" },
    }),
    prisma.hashtag.upsert({
      where: { name: "gaming" },
      update: {},
      create: { name: "gaming" },
    }),
    prisma.hashtag.upsert({
      where: { name: "music" },
      update: {},
      create: { name: "music" },
    }),
  ])

  // Link hashtags to threads
  await prisma.threadHashtag.createMany({
    skipDuplicates: true,
    data: [
      { threadId: threads[0].id, hashtagId: hashtags[0].id },
      { threadId: threads[0].id, hashtagId: hashtags[1].id },
      { threadId: threads[1].id, hashtagId: hashtags[2].id },
      { threadId: threads[3].id, hashtagId: hashtags[3].id },
      { threadId: threads[4].id, hashtagId: hashtags[4].id },
    ],
  })

  console.log("✅ Created hashtags and linked to threads")

  console.log("🎉 Seeding complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
