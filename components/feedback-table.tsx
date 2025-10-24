"use client"
import { Badge } from "@/components/ui/badge"

interface Observation {
  id: string
  area: string
  descripcion: string
  prioridad: "P0" | "P1" | "P2"
  impacto: string
  esfuerzo: string
  estado: string
  responsable: string
}

interface FeedbackTableProps {
  observations: Observation[]
}

export function FeedbackTable({ observations }: FeedbackTableProps) {
  const priorityColors = {
    P0: "bg-red-100 text-red-800",
    P1: "bg-yellow-100 text-yellow-800",
    P2: "bg-blue-100 text-blue-800",
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">ID</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Área</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Descripción</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Prioridad</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Impacto</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Esfuerzo</th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">Responsable</th>
          </tr>
        </thead>
        <tbody>
          {observations.map((obs) => (
            <tr key={obs.id} className="border-b hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-mono text-xs text-navy">{obs.id}</td>
              <td className="px-4 py-3 font-semibold text-gray-900">{obs.area}</td>
              <td className="px-4 py-3 text-gray-600 max-w-xs">{obs.descripcion}</td>
              <td className="px-4 py-3">
                <Badge className={priorityColors[obs.prioridad]}>{obs.prioridad}</Badge>
              </td>
              <td className="px-4 py-3 text-gray-600 text-xs">{obs.impacto}</td>
              <td className="px-4 py-3 text-gray-600 text-xs">{obs.esfuerzo}</td>
              <td className="px-4 py-3 text-gray-600">{obs.responsable}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
