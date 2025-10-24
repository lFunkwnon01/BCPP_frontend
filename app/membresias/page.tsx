"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import Link from "next/link"
import { PlanBadge } from "@/components/plan-badge"
import { EstimatedValue } from "@/components/estimated-value"
import { Tooltip } from "@/components/tooltip"
import { BenefitBadge } from "@/components/benefit-badge"

export default function MembershipsPage() {
  const tiers = [
    {
      name: "Premium Plus",
      price: 500,
      period: "anual",
      description: "Acceso completo a todos los beneficios",
      color: "bg-rojo",
      badge: "recommended",
      badgeText: "Plan Recomendado",
      estimatedValue: 2500,
      benefits: mockData.benefits.filter((b) => b.tiers.includes("premium_plus")),
    },
    {
      name: "Premium",
      price: 300,
      period: "anual",
      description: "Acceso a beneficios principales",
      color: "bg-navy",
      badge: "default",
      badgeText: "Popular",
      estimatedValue: 1800,
      benefits: mockData.benefits.filter((b) => b.tiers.includes("premium")),
    },
    {
      name: "Institucional",
      price: 200,
      period: "anual",
      description: "Acceso básico a la comunidad",
      color: "bg-verde",
      badge: "default",
      badgeText: "Entrada",
      estimatedValue: 1200,
      benefits: mockData.benefits.filter((b) => b.tiers.includes("institucional")),
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Planes de Membresía</h1>
          <p className="text-xl text-gray-200">
            Elige el plan que mejor se adapte a tu negocio y accede a oportunidades de networking UK–Perú
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier, i) => (
              <Card
                key={i}
                className={`overflow-hidden border-2 transition-all duration-300 hover:shadow-xl ${
                  i === 0 ? "border-rojo md:scale-105 shadow-lg" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {/* Badge */}
                <div className="flex justify-between items-start p-4 bg-gray-50">
                  <PlanBadge text={tier.badgeText} variant={tier.badge as any} />
                  <Tooltip text="Beneficios" content={`${tier.benefits.length} beneficios incluidos`} />
                </div>

                {/* Header */}
                <div className={`${tier.color} text-white p-6`}>
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-sm opacity-90">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="p-6 space-y-6">
                  <div>
                    <span className="text-4xl font-bold text-navy">${tier.price}</span>
                    <span className="text-gray-600 ml-2">/{tier.period}</span>
                  </div>

                  {/* Estimated Value */}
                  <EstimatedValue
                    basePrice={tier.price}
                    benefitsCount={tier.benefits.length}
                    estimatedValue={tier.estimatedValue}
                  />

                  {/* CTA */}
                  <Link href="/login">
                    <Button
                      className={`w-full transition-all duration-200 hover:shadow-md ${
                        i === 0 ? "bg-rojo hover:bg-red-700" : "bg-navy hover:bg-blue-900"
                      }`}
                      aria-label={`Solicitar membresía ${tier.name}`}
                    >
                      Solicitar Membresía
                    </Button>
                  </Link>

                  {/* Benefits */}
                  <div className="space-y-3 border-t pt-6">
                    <p className="font-semibold text-sm text-gray-700 mb-4">Beneficios incluidos:</p>
                    {tier.benefits.map((benefit) => (
                      <div key={benefit.id} className="flex gap-3">
                        <BenefitBadge included={true} label={benefit.title} />
                        <div>
                          <p className="font-medium text-sm text-gray-900">{benefit.title}</p>
                          <p className="text-xs text-gray-600">{benefit.description}</p>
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

      {/* Comparison Table */}
      <section className="py-16 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center text-navy">Comparativa Detallada</h2>
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label="Comparativa de beneficios por plan">
              <thead>
                <tr className="border-b-2 border-navy">
                  <th className="text-left py-4 px-4 font-bold text-navy">Beneficio</th>
                  <th className="text-center py-4 px-4 font-bold text-navy">Premium Plus</th>
                  <th className="text-center py-4 px-4 font-bold text-navy">Premium</th>
                  <th className="text-center py-4 px-4 font-bold text-navy">Institucional</th>
                </tr>
              </thead>
              <tbody>
                {mockData.benefits.map((benefit) => (
                  <tr key={benefit.id} className="border-b border-gray-200 hover:bg-white transition-colors">
                    <td className="py-4 px-4 font-medium text-gray-900">{benefit.title}</td>
                    <td className="text-center py-4 px-4">
                      {benefit.tiers.includes("premium_plus") ? (
                        <BenefitBadge included={true} label={benefit.title} />
                      ) : (
                        <BenefitBadge included={false} label={benefit.title} />
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {benefit.tiers.includes("premium") ? (
                        <BenefitBadge included={true} label={benefit.title} />
                      ) : (
                        <BenefitBadge included={false} label={benefit.title} />
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {benefit.tiers.includes("institucional") ? (
                        <BenefitBadge included={true} label={benefit.title} />
                      ) : (
                        <BenefitBadge included={false} label={benefit.title} />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-navy text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para unirte a BPCC?</h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Accede a una red de negocios exclusiva, eventos de networking y oportunidades de colaboración UK–Perú
          </p>
          <Link href="/login">
            <Button size="lg" className="bg-rojo hover:bg-red-700">
              Solicitar Membresía Ahora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
