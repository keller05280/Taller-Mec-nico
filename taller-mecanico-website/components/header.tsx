"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-bold text-lg">
              ⚙
            </div>
            <span className="font-bold text-xl">TallerPro</span>
          </Link>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-secondary transition">
              Inicio
            </Link>
            <Link href="/#servicios" className="hover:text-secondary transition">
              Servicios
            </Link>
            <Link href="/agendar" className="hover:text-secondary transition">
              Agendar Cita
            </Link>
            <Link
              href="/mis-citas"
              className="bg-secondary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition font-semibold"
            >
              Mis Citas
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="hover:text-secondary transition">
              Inicio
            </Link>
            <Link href="/#servicios" className="hover:text-secondary transition">
              Servicios
            </Link>
            <Link href="/agendar" className="hover:text-secondary transition">
              Agendar Cita
            </Link>
            <Link
              href="/mis-citas"
              className="bg-secondary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90 transition font-semibold inline-block"
            >
              Mis Citas
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
