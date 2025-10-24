"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { mockData } from "@/lib/mock-data"
import { Users } from "lucide-react"

export default function ComitesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Comités</h1>
          <p className="text-xl text-gray-200">Participa en nuestros comités especializados</p>
        </div>
      </section>

      {/* Committees */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.committees.map((committee) => (
              <Card key={committee.id} className="p-6 hover:shadow-lg transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-navy">{committee.name}</h3>
                </div>

                <p className="text-gray-600 mb-6">{committee.description}</p>

                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Miembros ({committee.members.length}):</p>
                  <div className="space-y-2">
                    {committee.members.map((member) => (
                      <div key={member.id} className="flex justify-between items-start text-sm">
                        <div>
                          <p className="font-medium text-gray-900">{member.organizationName}</p>
                          <p className="text-xs text-gray-600">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
