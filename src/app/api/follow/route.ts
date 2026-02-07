import { getOrCreateUser } from "@/lib/user"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// POST /api/follow - Follow/unfollow user
export async function POST(request: Request) {
  try {
    const user = await getOrCreateUser()

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const body = await request.json()
    const { targetUserId } = body

    if (!targetUserId) {
      return NextResponse.json({ error: "targetUserId is required" }, { status: 400 })
    }

    if (user.id === targetUserId) {
      return NextResponse.json({ error: "Cannot follow yourself" }, { status: 400 })
    }

    // Check if already following
    const existingFollow = await db.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: user.id,
          followingId: targetUserId,
        },
      },
    })

    if (existingFollow) {
      // Unfollow
      await db.follow.delete({
        where: { id: existingFollow.id },
      })
      return NextResponse.json({ action: "unfollowed" })
    } else {
      // Follow
      await db.follow.create({
        data: {
          followerId: user.id,
          followingId: targetUserId,
        },
      })

      // Create notification
      await db.notification.create({
        data: {
          type: "follow",
          message: `${user.name || user.username} started following you`,
          userId: targetUserId,
        },
      })

      return NextResponse.json({ action: "followed" })
    }
  } catch (error) {
    console.error("[FOLLOW_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
