"use client"

import { Navigation } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

export default function QAPage() {
  const qaChecklist = [
    {
      categoria: "Pruebas Funcionales",
      items: [
        { id: "F1", descripcion: "Login con email y contraseña", completado: false },
        { id: "F2", descripcion: "Registro de nuevo socio", completado: false },
        { id: "F3", descripcion: "Flujo de afiliación completo", completado: false },
        { id: "F4", descripcion: "Directorio de socios con filtros", completado: false },
      ],
    },
    {
      categoria: "Accesibilidad (WCAG AA)",
      items: [
        { id: "A1", descripcion: "Contraste de colores", completado: true },
        { id: "A2", descripcion: "Navegación por teclado", completado: true },
        { id: "A3", descripcion: "ARIA labels", completado: true },
        { id: "A4", descripcion: "Skip links", completado: true },
      ],
    },
    {
      categoria: "Rendimiento",
      items: [
        { id: "P1", descripcion: "Lighthouse score > 90", completado: false },
        { id: "P2", descripcion: "Time to Interactive < 3s", completado: false },
        { id: "P3", descripcion: "Lazy loading de imágenes", completado: true },
      ],
    },
    {
      categoria: "Seguridad",
      items: [
        { id: "S1", descripcion: "HTTPS en todas las rutas", completado: true },
        { id: "S2", descripcion: "CSRF protection", completado: false },
        { id: "S3", descripcion: "SQL injection prevention", completado: false },
        { id: "S4", descripcion: "XSS protection", completado: true },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Plan de QA y Seguridad</h1>
          <p className="text-gray-600">Checklist de pruebas y validaciones</p>
        </div>

        <div className="space-y-6">
          {qaChecklist.map((categoria, i) => (
            <Card key={i} className="p-6">
              <h3 className="text-lg font-bold text-navy mb-4">{categoria.categoria}</h3>
              <div className="space-y-3">
                {categoria.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                    <Checkbox checked={item.completado} />
                    <span className="font-mono text-xs text-gray-500">{item.id}</span>
                    <span className="flex-1 text-gray-900">{item.descripcion}</span>
                    <Badge
                      className={item.completado ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
                    >
                      {item.completado ? "Completado" : "Pendiente"}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
