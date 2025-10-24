"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Calendar, FileText, Users, Gift, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function PortalPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  }

  if (!user || user.role !== "member") {
    router.push("/login")
    return null
  }

  const memberTier = user.tier || "premium"
  const availableBenefits = mockData.benefits.filter((b) => b.tiers.includes(memberTier))
  const upcomingEvents = mockData.events.slice(0, 3)
  const exclusivePublications = mockData.publications.filter((p) => p.type === "Revista")

  const stats = [
    { label: "Beneficios Activos", value: availableBenefits.length, icon: Gift },
    { label: "Eventos Registrados", value: 5, icon: Calendar },
    { label: "Comités", value: 2, icon: Users },
    { label: "Publicaciones", value: exclusivePublications.length, icon: FileText },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Session Banner */}
      <div className="bg-verde text-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm">
              Sesión activa como <strong>{user.email}</strong> ({memberTier})
            </span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Bienvenido al Portal</h1>
          <p className="text-xl text-gray-200">Accede a todos tus beneficios y recursos exclusivos</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <Card key={i} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">{stat.label}</p>
                      <p className="text-3xl font-bold text-navy mt-2">{stat.value}</p>
                    </div>
                    <Icon className="w-8 h-8 text-navy opacity-20" />
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Beneficios */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-navy mb-6">Mis Beneficios</h2>
            <div className="space-y-4">
              {availableBenefits.map((benefit) => (
                <Card key={benefit.id} className="p-6 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-navy">{benefit.title}</h3>
                    <span className="text-xs bg-verde text-white px-2 py-1 rounded">Activo</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{benefit.description}</p>
                  <a href={benefit.tAndCUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm">
                      Ver términos y condiciones
                    </Button>
                  </a>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column - Quick Links */}
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Accesos Rápidos</h2>
            <div className="space-y-3">
              <Link href="/portal/beneficios">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Gift className="w-4 h-4 mr-2" />
                  Todos mis beneficios
                </Button>
              </Link>
              <Link href="/portal/eventos">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="w-4 h-4 mr-2" />
                  Mis eventos
                </Button>
              </Link>
              <Link href="/portal/comites">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Users className="w-4 h-4 mr-2" />
                  Mis comités
                </Button>
              </Link>
              <Link href="/portal/publicaciones">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="w-4 h-4 mr-2" />
                  Publicaciones
                </Button>
              </Link>
              <Link href="/portal/perfil">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Editar perfil
                </Button>
              </Link>
            </div>

            {/* Tier Info */}
            <Card className="mt-8 p-6 bg-gradient-to-br from-navy to-blue-900 text-white">
              <h3 className="font-bold mb-2">Tu Plan</h3>
              <p className="text-sm opacity-90 mb-4">
                {memberTier === "premium_plus"
                  ? "Premium Plus - Acceso completo a todos los beneficios"
                  : memberTier === "premium"
                    ? "Premium - Acceso a beneficios principales"
                    : "Institucional - Acceso básico a la comunidad"}
              </p>
              <Button
                variant="outline"
                className="w-full text-white border-white hover:bg-white hover:text-navy bg-transparent"
              >
                Actualizar plan
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-navy">Próximos Eventos</h2>
            <Link href="/portal/eventos">
              <Button variant="outline">Ver todos</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="p-6 hover:shadow-md transition">
                <div className="text-sm font-semibold text-rojo mb-2">{event.type}</div>
                <h3 className="font-bold text-navy mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{event.city}</p>
                <Button className="w-full">Registrarse</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
