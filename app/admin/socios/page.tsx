"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockData } from "@/lib/mock-data"
import { Edit2, Trash2, Plus, Search } from "lucide-react"
import type { Member } from "@/lib/types"

export default function AdminSociosPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [members, setMembers] = useState<Member[]>(mockData.members)
  const [editingId, setEditingId] = useState<string | null>(null)

  if (isLoading) return null
  if (!user || user.role !== "admin") {
    router.push("/login")
    return null
  }

  const filteredMembers = members.filter(
    (m) =>
      m.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.orgName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDelete = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
  }

  const handleEdit = (id: string) => {
    setEditingId(editingId === id ? null : id)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gris-bg">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Gestionar Socios</h1>
            <p className="text-xl text-gray-200">{members.length} socios en total</p>
          </div>
          <Button className="bg-rojo hover:bg-red-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nuevo Socio
          </Button>
        </div>
      </section>

      {/* Search */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar por nombre, empresa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Código</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Empresa</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Tier</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Estado</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-navy">{member.code}</td>
                      <td className="px-6 py-4 text-sm">
                        {member.firstName} {member.lastName}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{member.orgName}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-2 py-1 bg-navy text-white rounded text-xs">{member.tier}</span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            member.status === "active"
                              ? "bg-verde text-white"
                              : member.status === "approved"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(member.id)}
                            className="p-2 hover:bg-gray-100 rounded transition"
                          >
                            <Edit2 className="w-4 h-4 text-navy" />
                          </button>
                          <button
                            onClick={() => handleDelete(member.id)}
                            className="p-2 hover:bg-gray-100 rounded transition"
                          >
                            <Trash2 className="w-4 h-4 text-rojo" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
