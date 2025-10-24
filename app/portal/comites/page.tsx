"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Users } from "lucide-react"

export default function ComitesPortalPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) return null
  if (!user || user.role !== "member") {
    router.push("/login")
    return null
  }

  const myCommittees = mockData.committees.slice(0, 2)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis Comités</h1>
          <p className="text-xl text-gray-200">Comités en los que participas</p>
        </div>
      </section>

      {/* Committees */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myCommittees.map((committee) => (
              <Card key={committee.id} className="p-6 hover:shadow-lg transition">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-navy">{committee.name}</h3>
                </div>

                <p className="text-gray-600 mb-6">{committee.description}</p>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Miembros:</p>
                  <div className="space-y-2">
                    {committee.members.slice(0, 3).map((member) => (
                      <div key={member.id} className="text-sm">
                        <p className="font-medium text-gray-900">{member.organizationName}</p>
                        <p className="text-xs text-gray-600">{member.role}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full">Ver detalles</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
