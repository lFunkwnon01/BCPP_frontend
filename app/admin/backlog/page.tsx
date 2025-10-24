"use client"

import { Navigation } from "@/components/navigation"
import { BacklogView } from "@/components/backlog-view"
import backlogData from "@/docs/backlog-v1.json"

export default function BacklogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Backlog V1 Priorizado</h1>
          <p className="text-gray-600">Épicas, historias y criterios de aceptación para la V1</p>
        </div>

        <BacklogView epicas={backlogData.epicas} />
      </div>
    </div>
  )
}
