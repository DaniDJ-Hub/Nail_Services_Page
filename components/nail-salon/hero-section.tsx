import { WhatsAppButton } from "./whatsapp-button"
import { BUSINESS_CONFIG } from "@/lib/config"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-nails.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Badge */}
          <span className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm text-white text-sm font-medium rounded-full border border-white/20">
            ✨ Bienvenida a tu salón de uñas
          </span>

          {/* Business Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight text-balance">
            {BUSINESS_CONFIG.name}
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light max-w-2xl mx-auto text-pretty">
            {BUSINESS_CONFIG.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <WhatsAppButton
              phoneNumber={BUSINESS_CONFIG.whatsapp}
              message={BUSINESS_CONFIG.whatsappMessage}
              businessName={BUSINESS_CONFIG.name}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg shadow-lg shadow-primary/30 transition-all hover:scale-105"
            >
              👉 Agendar por WhatsApp
            </WhatsAppButton>
            
            <a
              href="#servicios"
              className="text-white/90 hover:text-white border border-white/30 hover:border-white/50 px-8 py-3 rounded-lg transition-all backdrop-blur-sm"
            >
              Ver Servicios
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-white/80 text-sm">
            <span className="flex items-center gap-2">
              <span className="text-primary">★</span> +500 clientas felices
            </span>
            <span className="flex items-center gap-2">
              <span className="text-primary">★</span> Productos de calidad
            </span>
            <span className="flex items-center gap-2">
              <span className="text-primary">★</span> Atención personalizada
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/70 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
