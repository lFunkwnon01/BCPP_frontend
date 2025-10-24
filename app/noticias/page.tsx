"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import Link from "next/link"

export default function NoticiasPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Noticias</h1>
          <p className="text-xl text-gray-200">Mantente informado sobre las últimas novedades de BPCC</p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockData.news.map((article) => (
              <Card key={article.id} className="overflow-hidden hover:shadow-lg transition flex flex-col">
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={article.coverImageUrl || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex gap-2 mb-3">
                    {article.categories.map((cat) => (
                      <span key={cat} className="text-xs bg-navy text-white px-2 py-1 rounded">
                        {cat}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-navy mb-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{article.summary}</p>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>{new Date(article.publishedAt).toLocaleDateString("es-PE")}</span>
                    <Link href={`/noticias/${article.slug}`}>
                      <Button variant="outline" size="sm">
                        Leer más
                      </Button>
                    </Link>
                  </div>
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
