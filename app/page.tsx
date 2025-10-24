"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { mockData } from "@/lib/mock-data"
import { AnimatedCounter } from "@/components/animated-counter"
import { FadeInSection } from "@/components/fade-in-section"
import { CardHover } from "@/components/card-hover"

export default function Home() {
  const stats = [
    { label: "Socios Activos", value: mockData.members.filter((m) => m.status === "active").length },
    { label: "Eventos Anuales", value: mockData.events.length },
    { label: "Comités", value: mockData.committees.length },
    { label: "Años de Trayectoria", value: 25 },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy to-blue-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in text-balance">
            Cámara de Comercio Peruano Británica
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in text-pretty">
            Conectando negocios, oportunidades y comunidades entre Perú y Reino Unido. Accede a una red exclusiva de
            empresas, eventos de networking y oportunidades de colaboración binacional.
          </p>
          <div className="flex gap-4 justify-center flex-wrap animate-fade-in">
            <Link href="/membresias">
              <Button size="lg" className="bg-rojo hover:bg-red-700 transition-all duration-200 hover:shadow-lg">
                Explorar Membresías
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-navy bg-transparent transition-all duration-200"
              >
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeInSection delay={0}>
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="font-bold text-navy mb-2">Networking Binacional</h3>
                <p className="text-sm text-gray-600">
                  Conecta con empresas británicas y peruanas en un ecosistema de negocios único
                </p>
              </Card>
            </FadeInSection>
            <FadeInSection delay={100}>
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="font-bold text-navy mb-2">Conocimiento Compartido</h3>
                <p className="text-sm text-gray-600">
                  Accede a eventos, publicaciones y recursos para impulsar tu negocio
                </p>
              </Card>
            </FadeInSection>
            <FadeInSection delay={200}>
              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="font-bold text-navy mb-2">Oportunidades Reales</h3>
                <p className="text-sm text-gray-600">
                  Participa en comités, colaboraciones y proyectos de impacto sostenible
                </p>
              </Card>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* KPIs Section */}
      <section className="py-16 px-4 bg-gris-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-navy">Nuestro Impacto</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <CardHover>
                  <Card className="p-6 text-center hover:border-navy transition-colors">
                    <div className="text-3xl font-bold text-navy mb-2">
                      <AnimatedCounter from={0} to={stat.value} duration={1500} />
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </Card>
                </CardHover>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-navy">Próximos Eventos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockData.events.slice(0, 3).map((event, i) => (
              <FadeInSection key={event.id} delay={i * 100}>
                <CardHover>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className="p-6">
                      <div className="text-sm font-semibold text-rojo mb-2">{event.type}</div>
                      <h3 className="text-lg font-bold mb-2 text-navy">{event.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                      <div className="flex justify-between items-center text-sm text-gray-500">
                        <span>{event.city}</span>
                        <span>{event.format}</span>
                      </div>
                    </div>
                  </Card>
                </CardHover>
              </FadeInSection>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/eventos">
              <Button variant="outline" className="transition-all duration-200 hover:shadow-md bg-transparent">
                Ver todos los eventos
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-navy text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-balance">¿Listo para unirte a BPCC?</h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto text-pretty">
            Accede a una red de negocios exclusiva, eventos de networking y oportunidades de colaboración UK–Perú.
            Impulsa tu negocio con conexiones que importan.
          </p>
          <Link href="/afiliacion">
            <Button size="lg" className="bg-rojo hover:bg-red-700 transition-all duration-200 hover:shadow-lg">
              Solicitar Membresía Ahora
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
