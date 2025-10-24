"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, ExternalLink } from "lucide-react"
import { mockData } from "@/lib/mock-data"

export default function PublicacionesPage() {
  const revistas = mockData.publications.filter((p) => p.type === "Revista")
  const reportes = mockData.publications.filter((p) => p.type === "Reporte económico")

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Publicaciones</h1>
          <p className="text-xl text-gray-200">Accede a nuestras revistas y reportes económicos</p>
        </div>
      </section>

      {/* Revistas */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-navy">Revista Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {revistas.map((pub) => (
              <Card key={pub.id} className="p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-center w-full h-32 bg-gradient-to-br from-navy to-blue-900 rounded-lg mb-4">
                  <FileText className="w-12 h-12 text-white" />
                </div>
                <h3 className="font-bold text-navy mb-2">{pub.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{pub.summary}</p>
                <p className="text-xs text-gray-500 mb-4">
                  Publicado: {new Date(pub.publishedAt).toLocaleDateString("es-PE")}
                </p>
                <div className="flex gap-2">
                  <a href={pub.fileUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 bg-transparent"
                    >
                      <Download className="w-4 h-4" />
                      PDF
                    </Button>
                  </a>
                  <a href={pub.issuuUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 bg-transparent"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ver
                    </Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>

          {/* Reportes */}
          <h2 className="text-3xl font-bold mb-8 text-navy">Reportes Económicos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportes.map((pub) => (
              <Card key={pub.id} className="p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-center w-full h-32 bg-gradient-to-br from-verde to-green-700 rounded-lg mb-4">
                  <FileText className="w-12 h-12 text-white" />
                </div>
                <h3 className="font-bold text-navy mb-2">{pub.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{pub.summary}</p>
                <p className="text-xs text-gray-500 mb-4">
                  Publicado: {new Date(pub.publishedAt).toLocaleDateString("es-PE")}
                </p>
                <div className="flex gap-2">
                  <a href={pub.fileUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 bg-transparent"
                    >
                      <Download className="w-4 h-4" />
                      PDF
                    </Button>
                  </a>
                  <a href={pub.issuuUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full flex items-center justify-center gap-2 bg-transparent"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ver
                    </Button>
                  </a>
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
