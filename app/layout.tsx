import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/lib/auth-context"
import { SkipLink } from "@/components/accessibility-skip-link"
import { FloatingCTA } from "@/components/floating-cta"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "BPCC - Cámara de Comercio Peruano Británica",
  description:
    "Plataforma oficial de la Cámara de Comercio Peruano Británica - Conectando negocios entre Perú y Reino Unido",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} font-sans antialiased`}>
        <SkipLink />
        <AuthProvider>{children}</AuthProvider>
        <FloatingCTA />
        <Analytics />
      </body>
    </html>
  )
}
