"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { Award, Users, Globe, Zap } from "lucide-react"
import Link from "next/link"
import { FadeInSection } from "@/components/fade-in-section"
import { CardHover } from "@/components/card-hover"

export default function QuienesSomosPage() {
  const values = [
    {
      icon: Award,
      title: "Excelencia",
      description: "Promovemos los más altos estándares en negocios y relaciones comerciales",
    },
    {
      icon: Users,
      title: "Comunidad",
      description: "Fomentamos la colaboración y el networking entre empresas",
    },
    {
      icon: Globe,
      title: "Globalidad",
      description: "Conectamos oportunidades entre Perú y Reino Unido",
    },
    {
      icon: Zap,
      title: "Innovación",
      description: "Impulsamos nuevas ideas y soluciones empresariales",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-gradient-to-r from-navy to-blue-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 text-balance">Quiénes Somos</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto text-pretty">
            La Cámara de Comercio Peruano Británica es una organización dedicada a fortalecer las relaciones comerciales
            y culturales entre Perú y Reino Unido, generando oportunidades reales de negocio y crecimiento mutuo.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeInSection delay={0}>
            <Card className="p-8 border-l-4 border-navy hover:shadow-lg transition-all duration-300">
              <h2 className="text-2xl font-bold text-navy mb-4">Misión</h2>
              <p className="text-gray-600 leading-relaxed">
                Facilitar y promover las relaciones comerciales, culturales y educativas entre Perú y Reino Unido,
                generando oportunidades de negocio y fortaleciendo la comunidad empresarial binacional.
              </p>
            </Card>
          </FadeInSection>

          <FadeInSection delay={100}>
            <Card className="p-8 border-l-4 border-rojo hover:shadow-lg transition-all duration-300">
              <h2 className="text-2xl font-bold text-navy mb-4">Visión</h2>
              <p className="text-gray-600 leading-relaxed">
                Ser la plataforma líder de conexión entre empresas, instituciones y profesionales peruanos y británicos,
                impulsando el crecimiento económico y la innovación en ambos países.
              </p>
            </Card>
          </FadeInSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-navy mb-12">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <FadeInSection key={i} delay={i * 100}>
                  <CardHover>
                    <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 h-full">
                      <Icon className="w-12 h-12 text-navy mx-auto mb-4" aria-hidden="true" />
                      <h3 className="font-bold text-navy mb-2">{value.title}</h3>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </Card>
                  </CardHover>
                </FadeInSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-navy mb-8">Nuestra Historia</h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <FadeInSection delay={0}>
              <p>
                La Cámara de Comercio Peruano Británica fue fundada hace más de 25 años con el objetivo de fortalecer
                los lazos comerciales entre Perú y Reino Unido. Desde entonces, hemos crecido significativamente,
                convirtiéndonos en una organización de referencia en la comunidad empresarial binacional.
              </p>
            </FadeInSection>
            <FadeInSection delay={100}>
              <p>
                A lo largo de los años, hemos facilitado innumerables transacciones comerciales, eventos de networking,
                y oportunidades de colaboración entre empresas peruanas y británicas. Nuestros miembros incluyen desde
                pequeñas empresas hasta grandes corporaciones multinacionales.
              </p>
            </FadeInSection>
            <FadeInSection delay={200}>
              <p>
                Hoy en día, contamos con {mockData.members.length} socios activos, organizamos más de{" "}
                {mockData.events.length} eventos anuales, y mantenemos comités especializados en educación,
                sostenibilidad e infraestructura.
              </p>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-navy mb-12">Nuestros Aliados</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {mockData.partners.slice(0, 10).map((partner, i) => (
              <FadeInSection key={partner.id} delay={i * 50}>
                <CardHover>
                  <Card className="p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 h-full">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <span className="text-xs font-bold text-gray-600 text-center px-2">{partner.name}</span>
                      </div>
                      <p className="text-xs text-gray-600">{partner.category}</p>
                    </div>
                  </Card>
                </CardHover>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-navy mb-4 text-balance">Únete a Nuestra Comunidad</h2>
          <p className="text-gray-600 mb-8 text-lg text-pretty">
            Sé parte de una red de empresas y profesionales comprometidos con el crecimiento mutuo, innovación y
            oportunidades de colaboración UK–Perú
          </p>
          <Link href="/afiliacion">
            <Button className="bg-rojo hover:bg-red-700 px-8 py-3 text-lg transition-all duration-200 hover:shadow-lg">
              Solicitar Membresía
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
