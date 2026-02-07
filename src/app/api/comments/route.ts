import { getOrCreateUser } from "@/lib/user"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// POST /api/comments - Create comment
export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser()

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const body = await request.json()
    const { content, threadId, parentId } = body

    if (!content || !threadId) {
      return NextResponse.json(
        { error: "Content and threadId are required" },
        { status: 400 }
      )
    }

    // Verify thread exists
    const thread = await db.thread.findUnique({
      where: { id: threadId, deletedAt: null },
    })

    if (!thread) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    // If replying, verify parent comment exists
    if (parentId) {
      const parent = await db.comment.findUnique({
        where: { id: parentId, deletedAt: null },
      })

      if (!parent) {
        return NextResponse.json({ error: "Parent comment not found" }, { status: 404 })
      }
    }

    const comment = await db.comment.create({
      data: {
        content,
        authorId: user.id,
        threadId,
        parentId,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            name: true,
            avatar: true,
          },
        },
      },
    })

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    console.error("[COMMENTS_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
