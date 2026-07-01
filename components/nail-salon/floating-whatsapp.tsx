"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"
import { BUSINESS_CONFIG } from "@/lib/config"

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true)
    }, 5000)

    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
    }
  }, [])

  const encodedMessage = encodeURIComponent(BUSINESS_CONFIG.whatsappMessage)
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp}?text=${encodedMessage}`

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="bg-white rounded-lg shadow-lg p-3 max-w-[200px] relative">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 bg-gray-200 rounded-full p-1 hover:bg-gray-300 transition-colors"
              aria-label="Cerrar mensaje"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="text-sm text-foreground">
              ¡Hola! 👋 ¿Te ayudamos a agendar tu cita?
            </p>
          </div>
          <div className="absolute bottom-0 right-6 w-3 h-3 bg-white transform rotate-45 translate-y-1.5 shadow-lg" />
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-in zoom-in duration-500"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25 pointer-events-none" />
    </div>
  )
}
