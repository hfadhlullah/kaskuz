import { Webhook } from "svix"
import { headers } from "next/headers"
import { WebhookEvent } from "@clerk/nextjs/server"
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    console.error("Missing CLERK_WEBHOOK_SECRET")
    return NextResponse.json({ error: "Missing webhook secret" }, { status: 500 })
  }

  // Get headers
  const headerPayload = await headers()
  const svix_id = headerPayload.get("svix-id")
  const svix_timestamp = headerPayload.get("svix-timestamp")
  const svix_signature = headerPayload.get("svix-signature")

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 })
  }

  // Get body
  const payload = await request.json()
  const body = JSON.stringify(payload)

  // Verify webhook
  const wh = new Webhook(WEBHOOK_SECRET)
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent
  } catch {
    console.error("Webhook verification failed")
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  // Handle events
  const eventType = evt.type

  if (eventType === "user.created") {
    const { id, email_addresses, username, first_name, last_name, image_url } = evt.data

    const email = email_addresses?.[0]?.email_address
    const name = [first_name, last_name].filter(Boolean).join(" ") || undefined

    await db.user.create({
      data: {
        clerkId: id,
        email: email || "",
        username: username || id,
        name,
        avatar: image_url,
      },
    })
  }

  if (eventType === "user.updated") {
    const { id, email_addresses, username, first_name, last_name, image_url } = evt.data

    const email = email_addresses?.[0]?.email_address
    const name = [first_name, last_name].filter(Boolean).join(" ") || undefined

    await db.user.update({
      where: { clerkId: id },
      data: {
        email: email || undefined,
        username: username || undefined,
        name,
        avatar: image_url,
      },
    })
  }

  if (eventType === "user.deleted") {
    const { id } = evt.data

    if (id) {
      await db.user.delete({
        where: { clerkId: id },
      })
    }
  }

  return NextResponse.json({ success: true })
}
