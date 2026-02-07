import { NextResponse } from "next/server"
import { pool } from "@/lib/raw-db"

// GET /api/threads/[id] - Get single thread with raw SQL for performance
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const start = performance.now()
  try {
    const { id } = await params
    console.log("[THREAD_GET] Fetching thread:", id)

    // Get thread with author and community
    const threadResult = await pool.query(`
      SELECT 
        t.*,
        u.id as "author_id",
        u.username as "author_username",
        u.name as "author_name",
        u.avatar as "author_avatar",
        c.id as "community_id",
        c.name as "community_name",
        c.slug as "community_slug",
        COALESCE(v.vote_count, 0) as vote_count,
        COALESCE(cm.comment_count, 0) as comment_count
      FROM "Thread" t
      JOIN "User" u ON t."authorId" = u.id
      JOIN "Community" c ON t."communityId" = c.id
      LEFT JOIN (
        SELECT "threadId", COALESCE(SUM(value), 0) as vote_count FROM "Vote" GROUP BY "threadId"
      ) v ON t.id = v."threadId"
      LEFT JOIN (
        SELECT "threadId", COUNT(*) as comment_count FROM "Comment" WHERE "deletedAt" IS NULL GROUP BY "threadId"
      ) cm ON t.id = cm."threadId"
      WHERE t.id = $1 AND t."deletedAt" IS NULL
    `, [id])

    if (threadResult.rows.length === 0) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    const row = threadResult.rows[0]

    // Get comments for this thread
    const commentsResult = await pool.query(`
      SELECT 
        c.id,
        c.content,
        c."createdAt",
        u.id as "author_id",
        u.username as "author_username",
        u.name as "author_name",
        u.avatar as "author_avatar"
      FROM "Comment" c
      JOIN "User" u ON c."authorId" = u.id
      WHERE c."threadId" = $1 AND c."parentId" IS NULL AND c."deletedAt" IS NULL
      ORDER BY c."createdAt" DESC
      LIMIT 50
    `, [id])

    const comments = commentsResult.rows.map((c: any) => ({
      id: c.id,
      content: c.content,
      createdAt: c.createdAt,
      author: {
        id: c.author_id,
        username: c.author_username,
        name: c.author_name,
        avatar: c.author_avatar,
      },
      replies: [], // Simplified - no nested replies for now
    }))

    const thread = {
      id: row.id,
      title: row.title,
      content: row.content,
      image: row.image,
      location: row.location,
      createdAt: row.createdAt,
      author: {
        id: row.author_id,
        username: row.author_username,
        name: row.author_name,
        avatar: row.author_avatar,
      },
      community: {
        id: row.community_id,
        name: row.community_name,
        slug: row.community_slug,
      },
      comments,
      stats: {
        likes: parseInt(row.vote_count) || 0,
        comments: parseInt(row.comment_count) || 0,
      },
    }

    const totalTime = performance.now() - start
    console.log(`[THREAD_GET] Completed in ${totalTime.toFixed(2)}ms`)

    return NextResponse.json(thread)
  } catch (error) {
    console.error("[THREAD_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// PATCH /api/threads/[id] - Update thread (keep simple, uses auth)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { auth } = await import("@clerk/nextjs/server")
    const { db } = await import("@/lib/db")
    
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const user = await db.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const thread = await db.thread.findUnique({
      where: { id },
    })

    if (!thread) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    if (thread.authorId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const body = await request.json()
    const { title, content, image, location } = body

    const updatedThread = await db.thread.update({
      where: { id },
      data: {
        title,
        content,
        image,
        location,
      },
    })

    return NextResponse.json(updatedThread)
  } catch (error) {
    console.error("[THREAD_PATCH]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// DELETE /api/threads/[id] - Soft delete thread
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { auth } = await import("@clerk/nextjs/server")
    const { db } = await import("@/lib/db")
    
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const user = await db.user.findUnique({
      where: { clerkId: userId },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const thread = await db.thread.findUnique({
      where: { id },
    })

    if (!thread) {
      return NextResponse.json({ error: "Thread not found" }, { status: 404 })
    }

    if (thread.authorId !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await db.thread.update({
      where: { id },
      data: { deletedAt: new Date() },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[THREAD_DELETE]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
