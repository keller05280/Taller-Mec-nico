export default function Hero() {
  return (
    <section className="relative h-96 bg-gradient-to-r from-primary via-primary to-secondary overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">Taller Mecánico Profesional</h1>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Servicios de reparación y mantenimiento de vehículos con tecnología de punta y profesionales certificados.
          </p>
          <div className="flex gap-4">
            <a
              href="/agendar"
              className="bg-secondary text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Agendar Cita Ahora
            </a>
            <a
              href="/#servicios"
              className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Ver Servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
