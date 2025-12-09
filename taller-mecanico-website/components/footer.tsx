export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">TallerPro</h3>
            <p className="text-sm opacity-90">Servicios profesionales de reparación y mantenimiento automotriz</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>
                <a href="/" className="hover:text-secondary transition">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/#servicios" className="hover:text-secondary transition">
                  Servicios
                </a>
              </li>
              <li>
                <a href="/agendar" className="hover:text-secondary transition">
                  Agendar
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Información</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Teléfono: (555) 123-4567</li>
              <li>Email: info@tallerpro.com</li>
              <li>Dirección: Calle Principal 123</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Síguenos</h4>
            <div className="flex gap-4 text-lg">
              <a href="#" className="hover:text-secondary transition">
                📘
              </a>
              <a href="#" className="hover:text-secondary transition">
                🐦
              </a>
              <a href="#" className="hover:text-secondary transition">
                📷
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-90">
          <p>© 2025 TallerPro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
