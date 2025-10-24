"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockData } from "@/lib/mock-data"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Calendar, User } from "lucide-react"

export default function NoticiaDetailPage() {
  const params = useParams()
  const slug = params.slug as string

  const article = mockData.news.find((n) => n.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-navy mb-4">Noticia no encontrada</h1>
            <Link href="/noticias">
              <Button>Volver a noticias</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const relatedNews = mockData.news.filter((n) => n.id !== article.id).slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/noticias" className="flex items-center gap-2 text-gray-300 hover:text-white mb-4">
            <ArrowLeft className="w-4 h-4" />
            Volver a noticias
          </Link>
          <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
          <div className="flex gap-4 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {new Date(article.publishedAt).toLocaleDateString("es-PE")}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              BPCC
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <img
              src={article.coverImageUrl || "/placeholder.svg"}
              alt={article.title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>

          <Card className="p-8 mb-8">
            <div className="mb-6">
              {article.categories.map((cat) => (
                <span key={cat} className="inline-block text-xs bg-navy text-white px-3 py-1 rounded mr-2 mb-2">
                  {cat}
                </span>
              ))}
            </div>

            <div className="prose prose-lg max-w-none text-gray-700 mb-8">
              <p className="text-xl font-semibold mb-4">{article.summary}</p>
              <p className="whitespace-pre-wrap">{article.body}</p>
            </div>

            <div className="border-t pt-6">
              <div className="flex gap-2 flex-wrap">
                {article.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-navy mb-6">Noticias Relacionadas</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((news) => (
                  <Card key={news.id} className="overflow-hidden hover:shadow-lg transition">
                    <div className="h-40 bg-gray-200">
                      <img
                        src={news.coverImageUrl || "/placeholder.svg"}
                        alt={news.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-navy mb-2 line-clamp-2">{news.title}</h3>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{news.summary}</p>
                      <Link href={`/noticias/${news.slug}`}>
                        <Button variant="outline" size="sm">
                          Leer más
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
