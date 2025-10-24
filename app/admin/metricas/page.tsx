"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MetricsDashboard } from "@/components/metrics-dashboard"
import { AuditLog } from "@/components/audit-log"

export default function MetricsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Métricas y Auditoría</h1>
          <p className="text-gray-600">KPIs, conversiones y bitácora de auditoría</p>
        </div>

        <div className="mb-8">
          <MetricsDashboard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <AuditLog />
          <Card className="p-6">
            <h3 className="text-lg font-bold text-navy mb-4">Exportaciones</h3>
            <div className="space-y-2">
              <Button className="w-full bg-navy hover:bg-blue-900">Exportar Métricas (CSV)</Button>
              <Button className="w-full bg-navy hover:bg-blue-900">Descargar Reporte (PDF)</Button>
              <Button className="w-full bg-navy hover:bg-blue-900">Exportar Auditoría (JSON)</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
