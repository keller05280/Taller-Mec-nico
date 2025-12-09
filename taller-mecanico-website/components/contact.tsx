export default function Contact() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">Contacta con nosotros</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-3xl">📞</div>
                <div>
                  <p className="font-semibold text-lg">Teléfono</p>
                  <p className="text-muted-foreground">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">📍</div>
                <div>
                  <p className="font-semibold text-lg">Ubicación</p>
                  <p className="text-muted-foreground">Calle Principal 123, Ciudad, CP 12345</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-3xl">🕐</div>
                <div>
                  <p className="font-semibold text-lg">Horarios</p>
                  <p className="text-muted-foreground">Lunes a Viernes: 8:00 - 18:00</p>
                  <p className="text-muted-foreground">Sábado: 9:00 - 14:00</p>
                  <p className="text-muted-foreground">Domingo: Cerrado</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Envía un mensaje</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Nombre</label>
                <input
                  type="text"
                  className="w-full border border-border rounded-lg px-4 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full border border-border rounded-lg px-4 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Mensaje</label>
                <textarea
                  rows={4}
                  className="w-full border border-border rounded-lg px-4 py-2 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Tu mensaje..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
