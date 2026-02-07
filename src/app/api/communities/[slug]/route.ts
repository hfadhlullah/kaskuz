import { db } from "@/lib/db"
import { NextResponse } from "next/server"

// GET /api/communities/[slug] - Get single community
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const community = await db.community.findUnique({
      where: { slug },
      include: {
        _count: {
          select: {
            members: true,
            threads: true,
          },
        },
        members: {
          take: 6,
          include: {
            user: {
              select: {
                id: true,
                username: true,
                name: true,
                avatar: true,
              },
            },
          },
        },
      },
    })

    if (!community) {
      return NextResponse.json({ error: "Community not found" }, { status: 404 })
    }

    return NextResponse.json(community)
  } catch (error) {
    console.error("[COMMUNITY_GET]", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
