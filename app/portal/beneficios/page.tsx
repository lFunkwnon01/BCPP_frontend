"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Lock, Check } from "lucide-react"

export default function BeneficiosPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) return null
  if (!user || user.role !== "member") {
    router.push("/login")
    return null
  }

  const memberTier = user.tier || "premium"
  const allBenefits = mockData.benefits
  const availableBenefits = allBenefits.filter((b) => b.tiers.includes(memberTier))
  const lockedBenefits = allBenefits.filter((b) => !b.tiers.includes(memberTier))

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis Beneficios</h1>
          <p className="text-xl text-gray-200">
            Tienes acceso a {availableBenefits.length} beneficios en tu plan {memberTier}
          </p>
        </div>
      </section>

      {/* Available Benefits */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-navy mb-8">Beneficios Disponibles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {availableBenefits.map((benefit) => (
              <Card key={benefit.id} className="p-6 border-2 border-verde">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-navy">{benefit.title}</h3>
                  <Check className="w-6 h-6 text-verde flex-shrink-0" />
                </div>
                <p className="text-gray-600 mb-4">{benefit.description}</p>
                <a href={benefit.tAndCUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm">
                    Ver términos y condiciones
                  </Button>
                </a>
              </Card>
            ))}
          </div>

          {/* Locked Benefits */}
          {lockedBenefits.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-navy mb-8">Beneficios Bloqueados</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {lockedBenefits.map((benefit) => (
                  <Card key={benefit.id} className="p-6 opacity-60 bg-gray-50">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-600">{benefit.title}</h3>
                      <Lock className="w-6 h-6 text-gray-400 flex-shrink-0" />
                    </div>
                    <p className="text-gray-600 mb-4">{benefit.description}</p>
                    <p className="text-xs text-gray-500 mb-4">Disponible en: {benefit.tiers.join(", ")}</p>
                    <Button variant="outline" size="sm" disabled>
                      Actualizar plan para acceder
                    </Button>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
