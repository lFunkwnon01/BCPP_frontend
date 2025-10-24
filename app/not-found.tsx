import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gris-bg px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-navy mb-4">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Página no encontrada</p>
        <p className="text-gray-600 mb-8">La página que buscas no existe o ha sido movida.</p>
        <Link href="/">
          <Button className="bg-navy hover:bg-blue-900">Volver al inicio</Button>
        </Link>
      </div>
    </div>
  )
}
