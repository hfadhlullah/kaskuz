import { auth } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// POST /api/votes - Create or update vote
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
    const { threadId, commentId, value } = body

    if (value !== 1 && value !== -1) {
      return NextResponse.json({ error: "Invalid vote value" }, { status: 400 })
    }

    if (!threadId && !commentId) {
      return NextResponse.json(
        { error: "threadId or commentId is required" },
        { status: 400 }
      )
    }

    if (threadId) {
      // Vote on thread
      const existingVote = await db.vote.findUnique({
        where: { userId_threadId: { userId: user.id, threadId } },
      })

      if (existingVote) {
        if (existingVote.value === value) {
          // Remove vote (toggle off)
          await db.vote.delete({
            where: { id: existingVote.id },
          })
          return NextResponse.json({ action: "removed" })
        } else {
          // Update vote
          await db.vote.update({
            where: { id: existingVote.id },
            data: { value },
          })
          return NextResponse.json({ action: "updated", value })
        }
      } else {
        // Create vote
        await db.vote.create({
          data: {
            userId: user.id,
            threadId,
            value,
          },
        })
        return NextResponse.json({ action: "created", value })
      }
    }

    if (commentId) {
      // Vote on comment
      const existingVote = await db.vote.findUnique({
        where: { userId_commentId: { userId: user.id, commentId } },
      })

      if (existingVote) {
        if (existingVote.value === value) {
          await db.vote.delete({
            where: { id: existingVote.id },
          })
          return NextResponse.json({ action: "removed" })
        } else {
          await db.vote.update({
            where: { id: existingVote.id },
            data: { value },
          })
          return NextResponse.json({ action: "updated", value })
        }
      } else {
        await db.vote.create({
          data: {
            userId: user.id,
            commentId,
            value,
          },
        })
        return NextResponse.json({ action: "created", value })
      }
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  } catch (error) {
    console.error("[VOTES_POST]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
