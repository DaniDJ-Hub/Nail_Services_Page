"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { WhatsAppButton } from "./whatsapp-button"
import { BUSINESS_CONFIG } from "@/lib/config"

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#contacto", label: "Contacto" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className={`text-xl md:text-2xl font-serif font-bold transition-colors ${
              isScrolled ? "text-foreground" : "text-white"
            }`}
          >
            {BUSINESS_CONFIG.name}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isScrolled ? "text-foreground" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <WhatsAppButton
              phoneNumber={BUSINESS_CONFIG.whatsapp}
              message={BUSINESS_CONFIG.whatsappMessage}
              businessName={BUSINESS_CONFIG.name}
              size="sm"
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Agendar Cita
            </WhatsAppButton>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors ${
              isScrolled ? "text-foreground" : "text-white"
            }`}
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground font-medium py-2 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <WhatsAppButton
              phoneNumber={BUSINESS_CONFIG.whatsapp}
              message={BUSINESS_CONFIG.whatsappMessage}
              businessName={BUSINESS_CONFIG.name}
              className="bg-primary hover:bg-primary/90 text-white w-full mt-2"
            >
              Agendar Cita
            </WhatsAppButton>
          </nav>
        </div>
      )}
    </header>
  )
}
