import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

// Use Inter as it's the closest to SF Pro Display for web
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
})

// System font stack for Apple-like typography
const systemFont = {
  variable: "--font-system",
}

export const metadata: Metadata = {
  title: "Learn English with Marlo | Avon English Academy",
  description:
    "Fun, interactive English lessons with Marlo at Avon English Academy. Build confidence through conversation practice, vocabulary building, and clear grammar explanations.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${systemFont.variable} antialiased`} style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif' }}>
      <body className="font-sans" style={{ fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}>{children}</body>
    </html>
  )
}
