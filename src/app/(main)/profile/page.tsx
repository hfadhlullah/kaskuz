import { getOrCreateUser } from "@/lib/user"
import { redirect } from "next/navigation"

export default async function ProfileRedirectPage() {
    const user = await getOrCreateUser()

    if (!user) {
        redirect("/")
    }

    redirect(`/profile/${user.username}`)
}
