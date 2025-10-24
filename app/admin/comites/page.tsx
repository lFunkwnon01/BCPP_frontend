"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Edit2, Trash2, Plus } from "lucide-react"
import type { Committee } from "@/lib/types"

export default function AdminComitesPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [committees, setCommittees] = useState<Committee[]>(mockData.committees)

  if (isLoading) return null
  if (!user || user.role !== "admin") {
    router.push("/login")
    return null
  }

  const handleDelete = (id: string) => {
    setCommittees(committees.filter((c) => c.id !== id))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gris-bg">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Gestionar Comités</h1>
            <p className="text-xl text-gray-200">{committees.length} comités en total</p>
          </div>
          <Button className="bg-rojo hover:bg-red-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Comité
          </Button>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {committees.map((committee) => (
              <Card key={committee.id} className="p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-navy">{committee.name}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded transition">
                      <Edit2 className="w-4 h-4 text-navy" />
                    </button>
                    <button
                      onClick={() => handleDelete(committee.id)}
                      className="p-2 hover:bg-gray-100 rounded transition"
                    >
                      <Trash2 className="w-4 h-4 text-rojo" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">{committee.description}</p>

                <div>
                  <p className="text-xs font-semibold text-gray-700 mb-2">Miembros ({committee.members.length}):</p>
                  <div className="space-y-1">
                    {committee.members.map((member) => (
                      <p key={member.id} className="text-xs text-gray-600">
                        {member.organizationName} - {member.role}
                      </p>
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
