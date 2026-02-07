import { getOrCreateUser } from "@/lib/user"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/bookmarks - Get user's bookmarks
export async function GET() {
  try {
    const user = await getOrCreateUser()

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const bookmarks = await db.bookmark.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: {
        thread: {
          include: {
            author: {
              select: {
                id: true,
                username: true,
                name: true,
                avatar: true,
              },
            },
            community: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
            _count: {
              select: {
                comments: true,
              },
            },
          },
        },
      },
    })

    return NextResponse.json(bookmarks)
  } catch (error) {
    console.error("[BOOKMARKS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// POST /api/bookmarks - Add/remove bookmark
export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser()

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const body = await request.json()
    const { threadId } = body

    if (!threadId) {
      return NextResponse.json({ error: "threadId is required" }, { status: 400 })
    }

    // Check if already bookmarked
    const existing = await db.bookmark.findUnique({
      where: {
        userId_threadId: {
          userId: user.id,
          threadId,
        },
      },
    })

    if (existing) {
      // Remove bookmark
      await db.bookmark.delete({
        where: { id: existing.id },
      })
      return NextResponse.json({ action: "removed" })
    } else {
      // Add bookmark
      await db.bookmark.create({
        data: {
          userId: user.id,
          threadId,
        },
      })
      return NextResponse.json({ action: "added" })
    }
  } catch (error) {
    console.error("[BOOKMARKS_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
