export function Footer() {
  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">BPCC</h3>
            <p className="text-gray-300 text-sm">Cámara de Comercio Peruano Británica</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="/quienes-somos" className="hover:text-white">
                  Quiénes somos
                </a>
              </li>
              <li>
                <a href="/membresias" className="hover:text-white">
                  Membresías
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/eventos" className="hover:text-white">
                  Eventos
                </a>
              </li>
              <li>
                <a href="/noticias" className="hover:text-white">
                  Noticias
                </a>
              </li>
              <li>
                <a href="/publicaciones" className="hover:text-white">
                  Publicaciones
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <p className="text-sm text-gray-300">Email: info@bpcc.org.pe</p>
            <p className="text-sm text-gray-300">Teléfono: +51 1 XXXX XXXX</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 BPCC. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
