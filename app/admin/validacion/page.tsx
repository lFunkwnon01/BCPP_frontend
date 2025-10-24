"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FeedbackTable } from "@/components/feedback-table"
import validationData from "@/docs/validation-template.json"

export default function ValidationPage() {
  const observations = validationData.feedback_session.observations

  const stats = [
    { label: "Total Observaciones", value: observations.length },
    { label: "P0 (Crítico)", value: observations.filter((o) => o.prioridad === "P0").length },
    { label: "P1 (Alto)", value: observations.filter((o) => o.prioridad === "P1").length },
    { label: "P2 (Bajo)", value: observations.filter((o) => o.prioridad === "P2").length },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Validación con Stakeholders</h1>
          <p className="text-gray-600">Síntesis de feedback y observaciones de la demo MVP</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="p-4">
              <div className="text-2xl font-bold text-navy">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </Card>
          ))}
        </div>

        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold text-navy mb-4">Observaciones Consolidadas</h2>
          <FeedbackTable observations={observations} />
        </Card>

        <div className="flex gap-4">
          <Button className="bg-navy hover:bg-blue-900">Exportar Feedback (CSV)</Button>
          <Button variant="outline">Descargar Reporte (PDF)</Button>
        </div>
      </div>
    </div>
  )
}
