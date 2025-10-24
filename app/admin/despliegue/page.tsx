"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function DeploymentPage() {
  const deployments = [
    {
      id: "D-001",
      version: "v1.0.0",
      ambiente: "staging",
      estado: "success",
      fecha: "2025-10-23 14:30",
      cambios: 45,
    },
    {
      id: "D-002",
      version: "v0.9.5",
      ambiente: "production",
      estado: "success",
      fecha: "2025-10-22 10:15",
      cambios: 32,
    },
  ]

  const monitoringMetrics = [
    { label: "Uptime", value: "99.9%", status: "success" },
    { label: "Response Time", value: "245ms", status: "success" },
    { label: "Error Rate", value: "0.02%", status: "success" },
    { label: "CPU Usage", value: "45%", status: "warning" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Plan de Despliegue y Monitoreo</h1>
          <p className="text-gray-600">Historial de despliegues y métricas de monitoreo</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {monitoringMetrics.map((metric, i) => (
            <Card key={i} className="p-4">
              <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
              <div className="text-2xl font-bold text-navy">{metric.value}</div>
              <Badge
                className={
                  metric.status === "success"
                    ? "bg-green-100 text-green-800 mt-2"
                    : "bg-yellow-100 text-yellow-800 mt-2"
                }
              >
                {metric.status === "success" ? "Normal" : "Atención"}
              </Badge>
            </Card>
          ))}
        </div>

        <Card className="p-6 mb-8">
          <h3 className="text-lg font-bold text-navy mb-4">Historial de Despliegues</h3>
          <div className="space-y-3">
            {deployments.map((deploy) => (
              <div
                key={deploy.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded border border-gray-200"
              >
                <div>
                  <div className="font-semibold text-gray-900">{deploy.version}</div>
                  <div className="text-xs text-gray-600">{deploy.fecha}</div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className="bg-blue-100 text-blue-800">{deploy.ambiente}</Badge>
                  <Badge className="bg-green-100 text-green-800">{deploy.cambios} cambios</Badge>
                  <Badge className="bg-green-100 text-green-800">Exitoso</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex gap-4">
          <Button className="bg-navy hover:bg-blue-900">Desplegar a Staging</Button>
          <Button className="bg-rojo hover:bg-red-700">Desplegar a Production</Button>
          <Button variant="outline">Ver Logs</Button>
        </div>
      </div>
    </div>
  )
}
