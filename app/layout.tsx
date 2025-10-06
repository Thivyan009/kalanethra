import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Kalanethra - Tamil Cultural Hub at SLIIT",
  description:
    "Celebrating Tamil heritage and culture at Sri Lanka Institute of Information Technology. Connect with Kalanethra, our vibrant Tamil community dedicated to preserving our rich traditions.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable} antialiased`}>
      <body>
        <ThemeProvider defaultTheme="light" storageKey="kalanethra-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
