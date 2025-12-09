const services = [
  {
    id: 1,
    name: "Cambio de Aceite",
    description: "Cambio de aceite y filtros con productos de calidad premium",
    price: "$45",
    icon: "🛢️",
    image: "/cambio-de-aceite-servicio.jpg",
  },
  {
    id: 2,
    name: "Reparación de Frenos",
    description: "Inspección y reparación completa del sistema de frenos",
    price: "$150",
    icon: "🛑",
    image: "/reparaci-n-frenos.jpg",
  },
  {
    id: 3,
    name: "Mantenimiento de Neumáticos",
    description: "Balanceo, rotación y alineación de neumáticos",
    price: "$80",
    icon: "🛞",
    image: "/neum-ticos-servicio.jpg",
  },
  {
    id: 4,
    name: "Diagnóstico Electrónico",
    description: "Escaneo completo del sistema electrónico del vehículo",
    price: "$60",
    icon: "🔧",
    image: "/diagn-stico-electr-nico.jpg",
  },
  {
    id: 5,
    name: "Reparación del Motor",
    description: "Reparación y overhaul completo del motor",
    price: "$500+",
    icon: "⚙️",
    image: "/reparaci-n-motor.jpg",
  },
  {
    id: 6,
    name: "Aire Acondicionado",
    description: "Recarga y mantenimiento del sistema de aire acondicionado",
    price: "$100",
    icon: "❄️",
    image: "/aire-acondicionado.jpg",
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nuestros Servicios</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios de mantenimiento y reparación para tu vehículo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition hover:scale-105 duration-300"
            >
              <div className="h-40 bg-muted relative overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-4xl mb-2">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">{service.price}</span>
                  <a
                    href="/agendar"
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition font-semibold text-sm"
                  >
                    Agendar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
