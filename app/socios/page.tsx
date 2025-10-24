"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"
import { mockData } from "@/lib/mock-data"
import type { Member } from "@/lib/types"
import { FadeInSection } from "@/components/fade-in-section"

export default function SociosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null)
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const industries = Array.from(new Set(mockData.members.map((m) => m.industry)))
  const tiers = Array.from(new Set(mockData.members.map((m) => m.tier)))

  const filteredMembers = useMemo(() => {
    return mockData.members.filter((member: Member) => {
      const matchesSearch =
        member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.orgName.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesIndustry = !selectedIndustry || member.industry === selectedIndustry
      const matchesTier = !selectedTier || member.tier === selectedTier

      return matchesSearch && matchesIndustry && matchesTier
    })
  }, [searchTerm, selectedIndustry, selectedTier])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Directorio de Socios</h1>
          <p className="text-xl text-gray-200">Conecta con {mockData.members.length} empresas e instituciones</p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 bg-gris-bg border-b">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" aria-hidden="true" />
              <Input
                placeholder="Buscar por nombre, empresa..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                aria-label="Buscar socios"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-600" aria-hidden="true" />
                <span className="text-sm font-medium text-gray-700">Industria:</span>
              </div>
              <button
                onClick={() => setSelectedIndustry(null)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                  !selectedIndustry
                    ? "bg-navy text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                }`}
                aria-pressed={!selectedIndustry}
              >
                Todas
              </button>
              {industries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                    selectedIndustry === industry
                      ? "bg-navy text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                  }`}
                  aria-pressed={selectedIndustry === industry}
                >
                  {industry}
                </button>
              ))}
            </div>

            {/* Tier Filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-sm font-medium text-gray-700">Tier:</span>
              <button
                onClick={() => setSelectedTier(null)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                  !selectedTier
                    ? "bg-navy text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                }`}
                aria-pressed={!selectedTier}
              >
                Todos
              </button>
              {tiers.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-navy ${
                    selectedTier === tier
                      ? "bg-navy text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:border-navy"
                  }`}
                  aria-pressed={selectedTier === tier}
                >
                  {tier}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex gap-2 justify-end">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className="bg-transparent"
              >
                Grid
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className="bg-transparent"
              >
                Lista
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-600 mb-6" role="status" aria-live="polite">
            Mostrando {filteredMembers.length} de {mockData.members.length} socios
          </p>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.map((member, i) => (
                <FadeInSection key={member.id} delay={i * 50}>
                  <Card className="p-6 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-navy">
                          {member.firstName} {member.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">{member.orgName}</p>
                      </div>
                      <span className="text-xs bg-navy text-white px-2 py-1 rounded">{member.tier}</span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 mb-4 flex-1">
                      <p>
                        <span className="font-medium">Código:</span> {member.code}
                      </p>
                      <p>
                        <span className="font-medium">Industria:</span> {member.industry}
                      </p>
                      <p>
                        <span className="font-medium">País:</span> {member.country}
                      </p>
                      <p>
                        <span className="font-medium">Estado:</span> {member.status}
                      </p>
                    </div>

                    <p className="text-sm text-gray-700 mb-4">{member.bio}</p>

                    <div className="flex gap-2 mt-auto">
                      <a href={`mailto:${member.email}`} className="flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full bg-transparent hover:bg-gray-50 transition-all duration-200"
                        >
                          Contactar
                        </Button>
                      </a>
                      {member.website && (
                        <a href={member.website} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full bg-transparent hover:bg-gray-50 transition-all duration-200"
                          >
                            Web
                          </Button>
                        </a>
                      )}
                    </div>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredMembers.map((member, i) => (
                <FadeInSection key={member.id} delay={i * 30}>
                  <Card className="p-4 hover:shadow-md transition-all duration-300">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h3 className="font-bold text-navy">
                          {member.firstName} {member.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {member.orgName} • {member.industry} • {member.country}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs bg-navy text-white px-2 py-1 rounded">{member.tier}</span>
                        <a href={`mailto:${member.email}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-transparent hover:bg-gray-50 transition-all duration-200"
                          >
                            Contactar
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                </FadeInSection>
              ))}
            </div>
          )}

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No se encontraron socios con los filtros seleccionados</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
