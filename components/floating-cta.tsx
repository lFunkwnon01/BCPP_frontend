"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { X } from "lucide-react"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible || !isScrolled) return null

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in">
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 max-w-xs">
        <div className="flex justify-between items-start gap-4 mb-3">
          <div>
            <p className="font-bold text-navy text-sm">¿Listo para unirte?</p>
            <p className="text-xs text-gray-600">Solicita tu membresía hoy</p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-400 hover:text-gray-600 focus:outline-none"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <Link href="/afiliacion" className="block">
          <Button className="w-full bg-rojo hover:bg-red-700 text-white text-sm">Solicitar Ahora</Button>
        </Link>
      </div>
    </div>
  )
}
