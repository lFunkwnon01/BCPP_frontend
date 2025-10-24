"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, DollarSign } from "lucide-react"
import { mockData } from "@/lib/mock-data"
import type { Event } from "@/lib/types"
import { FadeInSection } from "@/components/fade-in-section"

export default function EventosPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null)

  const eventTypes = Array.from(new Set(mockData.events.map((e) => e.type)))
  const formats = Array.from(new Set(mockData.events.map((e) => e.format)))

  const filteredEvents = useMemo(() => {
    return mockData.events
      .filter((event: Event) => {
        const matchesType = !selectedType || event.type === selectedType
        const matchesFormat = !selectedFormat || event.format === selectedFormat
        return matchesType && matchesFormat
      })
      .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())
  }, [selectedType, selectedFormat])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-PE", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Calendario de Eventos</h1>
          <p className="text-xl text-gray-200">{mockData.events.length} eventos programados</p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 bg-gris-bg border-b">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Tipo de evento:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedType(null)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                    !selectedType
                      ? "bg-navy text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                  }`}
                  aria-pressed={!selectedType}
                >
                  Todos
                </button>
                {eventTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                      selectedType === type
                        ? "bg-navy text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                    }`}
                    aria-pressed={selectedType === type}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Formato:</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedFormat(null)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                    !selectedFormat
                      ? "bg-navy text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                  }`}
                  aria-pressed={!selectedFormat}
                >
                  Todos
                </button>
                {formats.map((format) => (
                  <button
                    key={format}
                    onClick={() => setSelectedFormat(format)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                      selectedFormat === format
                        ? "bg-navy text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                    }`}
                    aria-pressed={selectedFormat === format}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredEvents.map((event, i) => (
            <FadeInSection key={event.id} delay={i * 50}>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/4 bg-gradient-to-br from-navy to-blue-900 text-white p-6 flex flex-col justify-center">
                    <div className="text-sm font-semibold opacity-90 mb-2">{event.type}</div>
                    <div className="text-2xl font-bold">{new Date(event.startAt).getDate()}</div>
                    <div className="text-sm opacity-75">
                      {new Date(event.startAt).toLocaleDateString("es-PE", { month: "short", year: "numeric" })}
                    </div>
                  </div>

                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-bold text-navy mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{formatDate(event.startAt)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>{event.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" aria-hidden="true" />
                        <span>{event.capacity} personas</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <DollarSign className="w-4 h-4" aria-hidden="true" />
                        <span>{event.price === 0 ? "Gratis" : `$${event.price}`}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs bg-navy text-white px-2 py-1 rounded">{event.format}</span>
                      {event.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:w-1/6 p-6 flex items-center justify-center border-t md:border-t-0 md:border-l">
                    <Button className="w-full bg-navy hover:bg-blue-900 transition-all duration-200">
                      Registrarse
                    </Button>
                  </div>
                </div>
              </Card>
            </FadeInSection>
          ))}

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No hay eventos con los filtros seleccionados</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
