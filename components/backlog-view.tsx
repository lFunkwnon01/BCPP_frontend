"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Story {
  id: string
  titulo: string
  criterios: string[]
  puntos: number
  dependencias: string[]
}

interface Epic {
  id: string
  nombre: string
  descripcion: string
  historias: Story[]
}

interface BacklogViewProps {
  epicas: Epic[]
}

export function BacklogView({ epicas }: BacklogViewProps) {
  const totalPuntos = epicas.reduce((sum, e) => sum + e.historias.reduce((s, h) => s + h.puntos, 0), 0)

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="text-sm text-gray-600">Total Story Points</div>
        <div className="text-3xl font-bold text-navy">{totalPuntos}</div>
      </div>

      {epicas.map((epic) => (
        <Card key={epic.id} className="p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-navy text-white">{epic.id}</Badge>
              <h3 className="text-lg font-bold text-navy">{epic.nombre}</h3>
            </div>
            <p className="text-gray-600 text-sm">{epic.descripcion}</p>
          </div>

          <div className="space-y-3">
            {epic.historias.map((story) => (
              <div key={story.id} className="bg-gray-50 p-4 rounded border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-mono text-xs text-gray-500">{story.id}</div>
                    <div className="font-semibold text-gray-900">{story.titulo}</div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">{story.puntos} pts</Badge>
                </div>
                <div className="text-xs text-gray-600">
                  <div className="font-semibold mb-1">Criterios de aceptación:</div>
                  <ul className="list-disc list-inside space-y-1">
                    {story.criterios.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}
