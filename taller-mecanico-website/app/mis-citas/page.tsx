"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { Trash2, Edit2, Check } from "lucide-react"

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

export default function MisCitas() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editFormData, setEditFormData] = useState<Appointment | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("appointments")
    setAppointments(stored ? JSON.parse(stored) : [])
    setLoading(false)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que deseas cancelar esta cita?")) {
      const updated = appointments.filter((apt) => apt.id !== id)
      setAppointments(updated)
      localStorage.setItem("appointments", JSON.stringify(updated))
    }
  }

  const handleEdit = (apt: Appointment) => {
    setEditingId(apt.id)
    setEditFormData({ ...apt })
  }

  const handleSaveEdit = () => {
    if (!editFormData) return
    const updated = appointments.map((apt) => (apt.id === editingId ? editFormData : apt))
    setAppointments(updated)
    localStorage.setItem("appointments", JSON.stringify(updated))
    setEditingId(null)
    setEditFormData(null)
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditFormData(null)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00")
    return date.toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 py-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-primary hover:underline mb-4 inline-block">
          ← Volver al inicio
        </Link>

        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Mis Citas Agendadas</h1>
          <p className="text-muted-foreground">Gestiona tus citas en el taller</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Cargando citas...</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-12 text-center">
            <p className="text-xl text-muted-foreground mb-6">No tienes citas agendadas</p>
            <Link
              href="/agendar"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition inline-block"
            >
              Agendar Primera Cita
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <div key={apt.id} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition">
                {editingId === apt.id && editFormData ? (
                  // Modo edición
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-1">Nombre</label>
                        <input
                          type="text"
                          value={editFormData.name}
                          onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                          className="w-full border border-border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Email</label>
                        <input
                          type="email"
                          value={editFormData.email}
                          onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                          className="w-full border border-border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Fecha</label>
                        <input
                          type="date"
                          value={editFormData.date}
                          onChange={(e) => setEditFormData({ ...editFormData, date: e.target.value })}
                          className="w-full border border-border rounded px-2 py-1 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Hora</label>
                        <input
                          type="time"
                          value={editFormData.time}
                          onChange={(e) => setEditFormData({ ...editFormData, time: e.target.value })}
                          className="w-full border border-border rounded px-2 py-1 text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 rounded border border-border hover:bg-muted transition text-sm"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleSaveEdit}
                        className="px-4 py-2 rounded bg-green-600 text-white hover:opacity-90 transition text-sm font-semibold flex items-center gap-2"
                      >
                        <Check size={16} /> Guardar
                      </button>
                    </div>
                  </div>
                ) : (
                  // Modo lectura
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{apt.name}</h3>
                        <span className="bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-semibold">
                          {apt.service}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p className="font-semibold text-foreground">📅 Fecha</p>
                          <p>{formatDate(apt.date)}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">🕐 Hora</p>
                          <p>{apt.time}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">🚗 Vehículo</p>
                          <p>{apt.vehicle}</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="font-semibold text-sm text-foreground">Contacto:</p>
                        <p className="text-sm text-muted-foreground">
                          {apt.email} | {apt.phone}
                        </p>
                      </div>
                      {apt.notes && (
                        <div className="mt-3">
                          <p className="font-semibold text-sm text-foreground">Notas:</p>
                          <p className="text-sm text-muted-foreground">{apt.notes}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 md:flex-col">
                      <button
                        onClick={() => handleEdit(apt)}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-semibold text-sm"
                      >
                        <Edit2 size={16} />
                        <span className="hidden md:inline">Editar</span>
                      </button>
                      <button
                        onClick={() => handleDelete(apt.id)}
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-semibold text-sm"
                      >
                        <Trash2 size={16} />
                        <span className="hidden md:inline">Cancelar</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
