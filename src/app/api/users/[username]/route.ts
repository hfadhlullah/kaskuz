import { NextResponse } from "next/server"
import { pool } from "@/lib/raw-db"

// GET /api/users/[username] - Get user profile with raw SQL for performance
export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const start = performance.now()
  try {
    const { username } = await params
    console.log("[USER_GET] Fetching profile:", username)

    // Get user with counts
    const userResult = await pool.query(`
      SELECT 
        u.id,
        u.username,
        u.name,
        u.avatar,
        u.bio,
        u.banner,
        u.karma,
        u."createdAt",
        COALESCE(t.thread_count, 0) as thread_count,
        COALESCE(followers.count, 0) as follower_count,
        COALESCE(following.count, 0) as following_count
      FROM "User" u
      LEFT JOIN (
        SELECT "authorId", COUNT(*) as thread_count FROM "Thread" WHERE "deletedAt" IS NULL GROUP BY "authorId"
      ) t ON u.id = t."authorId"
      LEFT JOIN (
        SELECT "followingId", COUNT(*) as count FROM "Follow" GROUP BY "followingId"
      ) followers ON u.id = followers."followingId"
      LEFT JOIN (
        SELECT "followerId", COUNT(*) as count FROM "Follow" GROUP BY "followerId"
      ) following ON u.id = following."followerId"
      WHERE u.username = $1
    `, [username])

    if (userResult.rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const row = userResult.rows[0]

    const user = {
      id: row.id,
      username: row.username,
      name: row.name,
      avatar: row.avatar,
      bio: row.bio,
      banner: row.banner,
      karma: row.karma,
      createdAt: row.createdAt,
      _count: {
        threads: parseInt(row.thread_count) || 0,
        followedBy: parseInt(row.follower_count) || 0,
        following: parseInt(row.following_count) || 0,
      },
    }

    // Get user's threads
    const threadsResult = await pool.query(`
      SELECT 
        t.*,
        u.id as "author_id",
        u.username as "author_username",
        u.name as "author_name",
        u.avatar as "author_avatar",
        COALESCE(v.vote_count, 0) as vote_count,
        COALESCE(cm.comment_count, 0) as comment_count
      FROM "Thread" t
      JOIN "User" u ON t."authorId" = u.id
      LEFT JOIN (
        SELECT "threadId", COUNT(*) as vote_count FROM "Vote" GROUP BY "threadId"
      ) v ON t.id = v."threadId"
      LEFT JOIN (
        SELECT "threadId", COUNT(*) as comment_count FROM "Comment" WHERE "deletedAt" IS NULL GROUP BY "threadId"
      ) cm ON t.id = cm."threadId"
      WHERE u.username = $1 AND t."deletedAt" IS NULL
      ORDER BY t."createdAt" DESC
      LIMIT 20
    `, [username])

    const threads = threadsResult.rows.map((t: any) => ({
      id: t.id,
      title: t.title,
      content: t.content,
      image: t.image,
      location: t.location,
      createdAt: t.createdAt,
      author: {
        id: t.author_id,
        username: t.author_username,
        name: t.author_name,
        avatar: t.author_avatar,
      },
      hashtags: [],
      stats: {
        likes: parseInt(t.vote_count) || 0,
        comments: parseInt(t.comment_count) || 0,
      },
    }))

    const totalTime = performance.now() - start
    console.log(`[USER_GET] Completed in ${totalTime.toFixed(2)}ms`)

    return NextResponse.json({
      user,
      threads,
      isFollowing: false, // Simplified - would need auth to check
    })
  } catch (error) {
    console.error("[USER_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
