"use client"

import { Card } from "@/components/ui/card"
import { calculateMetrics } from "@/lib/metrics"

export function MetricsDashboard() {
  const metrics = calculateMetrics()

  const kpis = [
    { label: "Socios Activos", value: metrics.activeMembers, total: metrics.totalMembers },
    { label: "Tasa de Conversión", value: `${metrics.conversionRate}%` },
    { label: "Eventos Próximos", value: metrics.upcomingEvents },
    { label: "NPS Score", value: metrics.nps },
    { label: "Premium Plus", value: metrics.premiumPlusMembers },
    { label: "Premium", value: metrics.premiumMembers },
    { label: "Institucional", value: metrics.institutionalMembers },
    { label: "Churn Rate", value: `${metrics.churnRate}%` },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <Card key={i} className="p-4 hover:shadow-lg transition-shadow">
          <div className="text-sm text-gray-600 mb-1">{kpi.label}</div>
          <div className="text-2xl font-bold text-navy">{kpi.value}</div>
          {kpi.total && <div className="text-xs text-gray-500">de {kpi.total}</div>}
        </Card>
      ))}
    </div>
  )
}
