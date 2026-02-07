
import { PrismaClient } from "@prisma/client"
import { Pool } from "pg"
import { PrismaPg } from "@prisma/adapter-pg"

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is required")
}

let prisma: PrismaClient

if (connectionString.startsWith("prisma+postgres://")) {
  prisma = new PrismaClient({ accelerateUrl: connectionString })
} else {
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  prisma = new PrismaClient({ adapter })
}

async function main() {
    console.log("🌱 Quick Seeding database...")

    try {
        // Ensure at least one user exists
        const user = await prisma.user.upsert({
            where: { username: "dev_user" },
            update: {},
            create: {
                clerkId: "user_2sO...", // Placeholder ID
                username: "dev_user",
                email: "dev@example.com",
                name: "Dev User",
                karma: 100,
            },
        })
        console.log(`✅ User ensured: ${user.username}`)

        // Ensure at least one community exists
        const community = await prisma.community.upsert({
            where: { slug: "general" },
            update: {},
            create: {
                name: "General",
                slug: "general",
                description: "General discussion",
                category: "General",
                members: {
                    create: {
                        userId: user.id,
                        role: "owner",
                    },
                },
            },
        })
        console.log(`✅ Community ensured: ${community.name}`)

    } catch (e) {
        console.error("Error during quick seed:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
