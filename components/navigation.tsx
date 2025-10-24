"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Menu, X, LogOut } from "lucide-react"
import { useState } from "react"

const publicNav = [
  { path: "/", label: "Home" },
  { path: "/quienes-somos", label: "Quiénes somos" },
  { path: "/membresias", label: "Membresías" },
  { path: "/socios", label: "Socios" },
  { path: "/comites", label: "Comités" },
  { path: "/eventos", label: "Eventos" },
  { path: "/noticias", label: "Noticias" },
  { path: "/publicaciones", label: "Publicaciones" },
  { path: "/contacto", label: "Contacto" },
]

const adminNav = [
  { path: "/admin", label: "Dashboard" },
  { path: "/admin/socios", label: "Socios" },
  { path: "/admin/eventos", label: "Eventos" },
  { path: "/admin/noticias", label: "Noticias" },
  { path: "/admin/publicaciones", label: "Publicaciones" },
  { path: "/admin/comites", label: "Comités" },
  { path: "/admin/config", label: "Configuración" },
]

const portalNav = [
  { path: "/portal", label: "Resumen" },
  { path: "/portal/beneficios", label: "Mis beneficios" },
  { path: "/portal/eventos", label: "Mis eventos" },
  { path: "/portal/comites", label: "Mis comités" },
  { path: "/portal/publicaciones", label: "Publicaciones" },
  { path: "/portal/perfil", label: "Mi perfil" },
]

export function Navigation() {
  const { user, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = user?.role === "admin" ? adminNav : user?.role === "member" ? portalNav : publicNav

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-navy rounded">
            <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BPCC</span>
            </div>
            <span className="font-bold text-navy hidden sm:inline">BPCC</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-navy hover:bg-gray-50 rounded-md transition focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Auth Section */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-sm text-gray-600">{user.email}</span>
                  <span className="text-xs bg-navy text-white px-2 py-1 rounded">{user.role}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-navy"
                  aria-label="Cerrar sesión"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Salir</span>
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button size="sm" className="focus:outline-none focus:ring-2 focus:ring-navy">
                  Iniciar sesión
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-navy"
              aria-expanded={isOpen}
              aria-label="Abrir menú de navegación"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-1" role="region" aria-label="Menú móvil">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-navy hover:bg-gray-50 rounded-md focus:outline-none focus:ring-2 focus:ring-navy"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
