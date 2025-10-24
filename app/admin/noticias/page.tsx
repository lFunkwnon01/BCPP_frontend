"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockData } from "@/lib/mock-data"
import { Edit2, Trash2, Plus, Search } from "lucide-react"
import type { News } from "@/lib/types"

export default function AdminNoticiasPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [news, setNews] = useState<News[]>(mockData.news)

  if (isLoading) return null
  if (!user || user.role !== "admin") {
    router.push("/login")
    return null
  }

  const filteredNews = news.filter((n) => n.title.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleDelete = (id: string) => {
    setNews(news.filter((n) => n.id !== id))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gris-bg">
      <Navigation />

      {/* Hero */}
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Gestionar Noticias</h1>
            <p className="text-xl text-gray-200">{news.length} noticias en total</p>
          </div>
          <Button className="bg-rojo hover:bg-red-700 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nueva Noticia
          </Button>
        </div>
      </section>

      {/* Search */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar por título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </section>

      {/* List */}
      <section className="py-6 px-4">
        <div className="max-w-7xl mx-auto space-y-4">
          {filteredNews.map((article) => (
            <Card key={article.id} className="p-6 hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-bold text-navy mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{article.summary}</p>
                  <div className="flex gap-2 flex-wrap">
                    {article.categories.map((cat) => (
                      <span key={cat} className="text-xs bg-navy text-white px-2 py-1 rounded">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <button className="p-2 hover:bg-gray-100 rounded transition">
                    <Edit2 className="w-4 h-4 text-navy" />
                  </button>
                  <button onClick={() => handleDelete(article.id)} className="p-2 hover:bg-gray-100 rounded transition">
                    <Trash2 className="w-4 h-4 text-rojo" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
