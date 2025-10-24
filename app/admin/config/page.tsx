"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function AdminConfigPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  if (isLoading) return null
  if (!user || user.role !== "admin") {
    router.push("/login")
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-gris-bg">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Configuración</h1>
          <p className="text-xl text-gray-200">Ajustes generales del sistema</p>
        </div>
      </section>

      {/* Settings */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-navy mb-6">Información General</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de la Organización</label>
                <Input defaultValue="Cámara de Comercio Peruano Británica" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email de Contacto</label>
                <Input defaultValue="info@bpcc.org.pe" type="email" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                <Input defaultValue="+51 1 XXXX XXXX" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                <Input defaultValue="Lima, Perú" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sitio Web</label>
                <Input defaultValue="https://www.bpcc.org.pe" />
              </div>

              <div className="pt-6 border-t">
                <h3 className="font-bold text-navy mb-4">Configuración de Membresía</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio Premium Plus (anual)</label>
                    <Input defaultValue="$500" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio Premium (anual)</label>
                    <Input defaultValue="$300" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio Institucional (anual)</label>
                    <Input defaultValue="$200" />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <h3 className="font-bold text-navy mb-4">Notificaciones</h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Enviar notificaciones de nuevos socios</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Enviar recordatorios de eventos</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Enviar reportes semanales</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <Button className="bg-navy hover:bg-blue-900">Guardar Cambios</Button>
                <Button variant="outline">Cancelar</Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
