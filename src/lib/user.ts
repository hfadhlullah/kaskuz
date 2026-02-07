import { auth, currentUser } from "@clerk/nextjs/server"
import { db } from "./db"

/**
 * Gets the current database user, syncing from Clerk if necessary.
 * Useful for local development where webhooks might not be reachable.
 */
export async function getOrCreateUser() {
  console.log("[getOrCreateUser] Starting...")
  const { userId } = await auth()
  console.log("[getOrCreateUser] Auth userId:", userId)
  if (!userId) return null

  let user = await db.user.findUnique({
    where: { clerkId: userId },
  })
  console.log("[getOrCreateUser] Found DB user:", !!user)

  if (!user) {
    console.log("[getOrCreateUser] Creating new user for:", userId)
    
    // Fallback/Mock for dev environment if Clerk hangs
    let clerkUser = null
    try {
      // Race currentUser against a timeout
      const userPromise = currentUser()
      const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000))
      clerkUser = await Promise.race([userPromise, timeoutPromise]) as any
      
      if (!clerkUser) {
         console.warn("[getOrCreateUser] currentUser() timed out or returned null")
      }
    } catch (e) {
      console.error("[getOrCreateUser] currentUser() failed:", e)
    }

    if (clerkUser) {
      user = await db.user.create({
        data: {
          clerkId: clerkUser.id,
          username: clerkUser.username || `user_${Math.random().toString(36).slice(2, 7)}`,
          email: clerkUser.emailAddresses[0].emailAddress,
          name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || null,
          avatar: clerkUser.imageUrl,
        },
      })
      console.log("[getOrCreateUser] User created:", user.id)
    } else if (process.env.NODE_ENV === "development") {
        console.log("[getOrCreateUser] Dev fallback: checking for existing dev_user")
        // Try to find ANY user to fallback to in dev
        user = await db.user.findFirst()
        if (user) {
             console.log("[getOrCreateUser] Dev fallback: using existing user", user.username)
        }
    } else {
      console.log("[getOrCreateUser] fail to get current user from clerk")
    }
  }

  return user
}
