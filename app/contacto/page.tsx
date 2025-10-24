"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Clock } from "lucide-react"
import Link from "next/link"

export default function ContactoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Contacto</h1>
          <p className="text-xl text-gray-200">Ponte en contacto con nosotros</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-navy flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-navy mb-1">Email</h3>
                  <p className="text-gray-600 text-sm">info@bpcc.org.pe</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-navy flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-navy mb-1">Teléfono</h3>
                  <p className="text-gray-600 text-sm">+51 1 XXXX XXXX</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-navy flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-navy mb-1">Ubicación</h3>
                  <p className="text-gray-600 text-sm">Lima, Perú</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-navy flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-navy mb-1">Horario</h3>
                  <p className="text-gray-600 text-sm">Lunes a Viernes: 9:00 - 18:00</p>
                </div>
              </div>
            </Card>

            <Link href="/afiliacion" className="block">
              <Button className="w-full bg-rojo hover:bg-red-700 transition-all duration-200">
                Solicitar Afiliación
              </Button>
            </Link>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-navy mb-6">Envíanos un Mensaje</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                    <Input placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input type="email" placeholder="tu@email.com" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Empresa</label>
                  <Input placeholder="Nombre de tu empresa" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Asunto</label>
                  <Input placeholder="¿En qué podemos ayudarte?" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
                  <textarea
                    placeholder="Cuéntanos más..."
                    rows={5}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy transition-all duration-200"
                  />
                </div>

                <Button className="w-full bg-navy hover:bg-blue-900 transition-all duration-200">Enviar Mensaje</Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
