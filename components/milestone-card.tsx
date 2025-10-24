"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface MilestoneCardProps {
  id: string
  nombre: string
  semanas: number
  inicio: string
  fin: string
  alcance: string[]
}

export function MilestoneCard({ id, nombre, semanas, inicio, fin, alcance }: MilestoneCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <Badge className="bg-navy text-white mb-2">{id}</Badge>
          <h3 className="text-lg font-bold text-navy">{nombre}</h3>
        </div>
        <Badge className="bg-blue-100 text-blue-800">{semanas} semanas</Badge>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        {inicio} → {fin}
      </p>

      <div>
        <h4 className="font-semibold text-sm text-gray-700 mb-2">Alcance</h4>
        <ul className="space-y-1">
          {alcance.map((item, i) => (
            <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
              <span className="text-navy">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
