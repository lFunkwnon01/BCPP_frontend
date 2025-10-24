"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { RoadmapTimeline } from "@/components/roadmap-timeline"
import roadmapData from "@/docs/roadmap-v1.json"

export default function RoadmapPage() {
  const totalSemanas = roadmapData.hitos.reduce((sum, h) => sum + h.semanas, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Roadmap V1</h1>
          <p className="text-gray-600">5 hitos con dependencias, riesgos y mitigaciones</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <div className="text-2xl font-bold text-navy">{roadmapData.hitos.length}</div>
            <div className="text-sm text-gray-600">Hitos</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-navy">{totalSemanas}</div>
            <div className="text-sm text-gray-600">Semanas Totales</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-navy">10</div>
            <div className="text-sm text-gray-600">Riesgos Identificados</div>
          </Card>
        </div>

        <RoadmapTimeline hitos={roadmapData.hitos} />
      </div>
    </div>
  )
}
