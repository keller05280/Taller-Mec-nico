const testimonials = [
  {
    id: 1,
    name: "Carlos García",
    text: "Excelente servicio y muy profesionales. Mi auto quedó como nuevo.",
    rating: 5,
    avatar: "👨‍💼",
  },
  {
    id: 2,
    name: "María López",
    text: "Muy rápido, eficiente y con precios justos. Lo recomiendo.",
    rating: 5,
    avatar: "👩‍💼",
  },
  {
    id: 3,
    name: "Juan Pérez",
    text: "Equipos modernos y técnicos muy competentes. Volveré seguro.",
    rating: 5,
    avatar: "👨‍🔧",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16">Lo que dicen nuestros clientes</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card border border-border rounded-xl p-8">
              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
