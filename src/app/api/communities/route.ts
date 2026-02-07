import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/communities - List communities
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const limit = parseInt(searchParams.get("limit") || "20")

    const communities = await db.community.findMany({
      where: search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
            ],
          }
        : undefined,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: {
            members: true,
            threads: true,
          },
        },
      },
    })

    return NextResponse.json(communities)
  } catch (error) {
    console.error("[COMMUNITIES_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// POST /api/communities - Create community
export async function POST(request: Request) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await db.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const body = await request.json()
    const { name, description, category, isPrivate } = body

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 })
    }

    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    // Check if slug exists
    const existing = await db.community.findUnique({
      where: { slug },
    })

    if (existing) {
      return NextResponse.json(
        { error: "Community with this name already exists" },
        { status: 409 }
      )
    }

    const community = await db.community.create({
      data: {
        name,
        slug,
        description,
        category,
        isPrivate: isPrivate || false,
        members: {
          create: {
            userId: user.id,
            role: "owner",
          },
        },
      },
      include: {
        _count: {
          select: {
            members: true,
            threads: true,
          },
        },
      },
    })

    return NextResponse.json(community, { status: 201 })
  } catch (error) {
    console.error("[COMMUNITIES_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
