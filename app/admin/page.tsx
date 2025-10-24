"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { mockData } from "@/lib/mock-data"
import { Users, Calendar, FileText, BookOpen, BarChart3 } from "lucide-react"

export default function AdminDashboard() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) return null
  if (!user || user.role !== "admin") {
    router.push("/login")
    return null
  }

  const stats = [
    {
      label: "Socios Activos",
      value: mockData.members.filter((m) => m.status === "active").length,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Eventos",
      value: mockData.events.length,
      icon: Calendar,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Noticias",
      value: mockData.news.length,
      icon: FileText,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Publicaciones",
      value: mockData.publications.length,
      icon: BookOpen,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Comités",
      value: mockData.committees.length,
      icon: Users,
      color: "bg-red-100 text-red-600",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gris-bg">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-xl text-gray-200">Gestiona todos los aspectos de BPCC</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <Card key={i} className="p-6">
                  <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-navy mt-2">{stat.value}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-6">Acciones Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <Users className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Gestionar Socios</h3>
              <p className="text-sm text-gray-600 mb-4">Ver, editar y crear socios</p>
              <a href="/admin/socios" className="text-navy font-medium text-sm hover:underline">
                Ir al CRUD →
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <Calendar className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Gestionar Eventos</h3>
              <p className="text-sm text-gray-600 mb-4">Crear y editar eventos</p>
              <a href="/admin/eventos" className="text-navy font-medium text-sm hover:underline">
                Ir al CRUD →
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <FileText className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Gestionar Noticias</h3>
              <p className="text-sm text-gray-600 mb-4">Publicar y editar noticias</p>
              <a href="/admin/noticias" className="text-navy font-medium text-sm hover:underline">
                Ir al CRUD →
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <BookOpen className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Gestionar Publicaciones</h3>
              <p className="text-sm text-gray-600 mb-4">Subir revistas y reportes</p>
              <a href="/admin/publicaciones" className="text-navy font-medium text-sm hover:underline">
                Ir al CRUD →
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <Users className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Gestionar Comités</h3>
              <p className="text-sm text-gray-600 mb-4">Crear y editar comités</p>
              <a href="/admin/comites" className="text-navy font-medium text-sm hover:underline">
                Ir al CRUD →
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <BarChart3 className="w-8 h-8 text-navy mb-3" />
              <h3 className="font-bold text-navy mb-2">Configuración</h3>
              <p className="text-sm text-gray-600 mb-4">Ajustes generales del sistema</p>
              <a href="/admin/config" className="text-navy font-medium text-sm hover:underline">
                Ir a configuración →
              </a>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
