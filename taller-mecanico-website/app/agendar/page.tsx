"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

interface Appointment {
  id: string
  name: string
  email: string
  phone: string
  vehicle: string
  service: string
  date: string
  time: string
  notes: string
}

const SERVICES = [
  "Cambio de Aceite",
  "Reparación de Frenos",
  "Mantenimiento de Neumáticos",
  "Diagnóstico Electrónico",
  "Reparación del Motor",
  "Aire Acondicionado",
  "Alineación de Dirección",
  "Revisión General",
]

export default function AgendarCita() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    service: SERVICES[0],
    date: "",
    time: "",
    notes: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setError("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validar campos
    if (!formData.name || !formData.email || !formData.phone || !formData.vehicle || !formData.date || !formData.time) {
      setError("Por favor completa todos los campos requeridos")
      return
    }

    // Obtener citas existentes
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")

    // Crear nueva cita
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      ...formData,
    }

    appointments.push(newAppointment)
    localStorage.setItem("appointments", JSON.stringify(appointments))

    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        vehicle: "",
        service: SERVICES[0],
        date: "",
        time: "",
        notes: "",
      })
      setSubmitted(false)
    }, 3000)
  }

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split("T")[0]

  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 30)
  const maxDateStr = maxDate.toISOString().split("T")[0]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 py-20 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-primary hover:underline mb-4 inline-block">
          ← Volver al inicio
        </Link>

        <div className="bg-card border border-border rounded-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-2">Agendar una Cita</h1>
          <p className="text-muted-foreground mb-8">Completa el formulario para reservar tu cita en nuestro taller</p>

          {submitted && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6">
              ✓ Cita agendada exitosamente. Te contactaremos pronto para confirmar.
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">✗ {error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold mb-2">Nombre Completo *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Juan Pérez"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="juan@email.com"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-sm font-semibold mb-2">Teléfono *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="(555) 123-4567"
                />
              </div>

              {/* Vehículo */}
              <div>
                <label className="block text-sm font-semibold mb-2">Vehículo *</label>
                <input
                  type="text"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Ej: Toyota 2020"
                />
              </div>

              {/* Servicio */}
              <div>
                <label className="block text-sm font-semibold mb-2">Servicio *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-sm font-semibold mb-2">Fecha de la Cita *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={minDate}
                  max={maxDateStr}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Hora */}
              <div>
                <label className="block text-sm font-semibold mb-2">Hora de la Cita *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Notas */}
            <div>
              <label className="block text-sm font-semibold mb-2">Notas o Comentarios</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="w-full border border-border rounded-lg px-4 py-3 bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                placeholder="Describe el problema de tu vehículo o cualquier detalle importante..."
              ></textarea>
            </div>

            {/* Botón Submit */}
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold text-lg hover:opacity-90 transition"
            >
              Agendar Cita Ahora
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            * Campos requeridos. Te contactaremos para confirmar tu cita.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
