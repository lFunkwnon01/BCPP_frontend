"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Hito {
  id: string
  nombre: string
  semanas: number
  inicio: string
  fin: string
  alcance: string[]
  riesgos: string[]
  mitigacion: string[]
}

interface RoadmapTimelineProps {
  hitos: Hito[]
}

export function RoadmapTimeline({ hitos }: RoadmapTimelineProps) {
  return (
    <div className="space-y-6">
      {hitos.map((hito, index) => (
        <div key={hito.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-navy text-white flex items-center justify-center font-bold">
              {index + 1}
            </div>
            {index < hitos.length - 1 && <div className="w-1 h-24 bg-gray-300 mt-2"></div>}
          </div>

          <Card className="flex-1 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-navy">{hito.nombre}</h3>
                <p className="text-sm text-gray-600">
                  {hito.inicio} → {hito.fin} ({hito.semanas} semanas)
                </p>
              </div>
              <Badge className="bg-green-100 text-green-800">{hito.semanas}w</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Alcance</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {hito.alcance.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-navy mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Riesgos</h4>
                <ul className="text-xs text-red-600 space-y-1">
                  {hito.riesgos.map((risk, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">⚠</span>
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2">Mitigación</h4>
                <ul className="text-xs text-green-600 space-y-1">
                  {hito.mitigacion.map((mit, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{mit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  )
}
