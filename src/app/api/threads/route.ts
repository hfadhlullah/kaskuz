import { getOrCreateUser } from "@/lib/user"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/threads - List threads
export async function GET(request: Request) {
  const start = performance.now()
  try {
    const { searchParams } = new URL(request.url)
    const communitySlug = searchParams.get("community")
    const cursor = searchParams.get("cursor")
    const limit = parseInt(searchParams.get("limit") || "20")

    const queryStart = performance.now()
    // RAW FALLBACK for performance issues
    const { pool } = await import("@/lib/raw-db")
    
    const rawResult = await pool.query(`
      SELECT 
        t.*,
        u.username as "author_username",
        u.name as "author_name",
        u.avatar as "author_avatar",
        c.name as "community_name",
        c.slug as "community_slug",
        COUNT(DISTINCT cm.id) as comment_count,
        TOTAL_VOTES.val as vote_count
      FROM "Thread" t
      JOIN "User" u ON t."authorId" = u.id
      JOIN "Community" c ON t."communityId" = c.id
      LEFT JOIN "Comment" cm ON t.id = cm."threadId"
      LEFT JOIN (
        SELECT "threadId", COUNT(*) as val FROM "Vote" GROUP BY "threadId"
      ) TOTAL_VOTES ON t.id = TOTAL_VOTES."threadId"
      WHERE t."deletedAt" IS NULL
      ${communitySlug ? 'AND c.slug = $1' : ''}
      GROUP BY t.id, u.id, c.id, TOTAL_VOTES.val
      ORDER BY t."createdAt" DESC
      LIMIT ${communitySlug ? '$2' : '$1'}
    `, communitySlug ? [communitySlug, limit] : [limit])
    
    const queryEnd = performance.now()

    const threadsWithStats = rawResult.rows.map((row: any) => ({
      ...row,
      author: {
        id: row.authorId,
        username: row.author_username,
        name: row.author_name,
        avatar: row.author_avatar,
      },
      community: {
        id: row.communityId,
        name: row.community_name,
        slug: row.community_slug,
      },
      stats: {
        likes: parseInt(row.vote_count || "0"),
        comments: parseInt(row.comment_count || "0"),
      },
      hashtags: [], 
    }))

    const totalTime = performance.now() - start
    console.log(`[THREADS_GET] RAW Total: ${totalTime.toFixed(2)}ms, DB Query: ${(queryEnd - queryStart).toFixed(2)}ms`)

    return NextResponse.json({
      threads: threadsWithStats,
      nextCursor: null, // Simplified for raw fallback
    })
  } catch (error) {
    console.error("[THREADS_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

// POST /api/threads - Create thread
export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser()

    if (!user) {
      return NextResponse.json({ error: "User not found. Please ensure you are logged in." }, { status: 404 })
    }

    const body = await request.json()
    const { title, content, communityId, image, location, hashtags } = body

    // Detailed debug logging
    console.log("[THREADS_POST] Received data:", { 
      title: title?.substring(0, 20), 
      contentLength: content?.length, 
      communityId 
    })

    if (!title || !content || !communityId) {
      console.error("[THREADS_POST] Validation failed:", { title: !!title, content: !!content, communityId: !!communityId })
      return NextResponse.json(
        { error: "Title, content, and community are required" },
        { status: 400 }
      )
    }

    console.log("[THREADS_POST] Creating thread in DB...")
    const thread = await db.thread.create({
      data: {
        title,
        content,
        image,
        location,
        authorId: user.id,
        communityId,
        hashtags: hashtags?.length
          ? {
              create: hashtags.map((tag: string) => ({
                hashtag: {
                  connectOrCreate: {
                    where: { name: tag.toLowerCase() },
                    create: { name: tag.toLowerCase() },
                  },
                },
              })),
            }
          : undefined,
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
        community: {
          select: {
            id: true,
            name: true,
            slug: true,
            description: true, // Also include description if needed by UI
          },
        },
      },
    })
    console.log("[THREADS_POST] Thread created successfully:", thread.id)

    return NextResponse.json(thread, { status: 201 })
  } catch (error) {
    console.error("[THREADS_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
