import type { Metadata } from "next"
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs"
import "./globals.css"

export const metadata: Metadata = {
  title: "KasKuz - Modern Community Platform",
  description: "A next-generation community platform combining forums, social media, and community building for the Gen-Z generation.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="dark">
        <body className="min-h-screen antialiased bg-black text-foreground">
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
