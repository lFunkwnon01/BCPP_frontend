"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Calendar, MapPin, Users } from "lucide-react"

export default function EventosPortalPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) return null
  if (!user || user.role !== "member") {
    router.push("/login")
    return null
  }

  const registeredEvents = mockData.events.slice(0, 5)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis Eventos</h1>
          <p className="text-xl text-gray-200">Eventos a los que estás registrado</p>
        </div>
      </section>

      {/* Events */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {registeredEvents.map((event) => (
            <Card key={event.id} className="p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-navy mb-2">{event.title}</h3>
                  <span className="text-xs bg-navy text-white px-2 py-1 rounded">{event.type}</span>
                </div>
                <span className="text-xs bg-verde text-white px-2 py-1 rounded">Registrado</span>
              </div>

              <p className="text-gray-600 mb-4">{event.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(event.startAt).toLocaleDateString("es-PE")}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{event.city}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{event.capacity} personas</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button>Agregar a calendario</Button>
                <Button variant="outline">Cancelar registro</Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
