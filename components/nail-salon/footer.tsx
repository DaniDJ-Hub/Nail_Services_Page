import { Instagram, Facebook, Heart } from "lucide-react"
import { BUSINESS_CONFIG } from "@/lib/config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">{BUSINESS_CONFIG.name}</h3>
            <p className="text-white/70">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#servicios" className="text-white/70 hover:text-primary transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-white/70 hover:text-primary transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#testimonios" className="text-white/70 hover:text-primary transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/70 hover:text-primary transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-3">
              {BUSINESS_CONFIG.social.instagram && (
                <a
                  href={BUSINESS_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {BUSINESS_CONFIG.social.facebook && (
                <a
                  href={BUSINESS_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {currentYear} {BUSINESS_CONFIG.name}. Todos los derechos reservados.
            </p>
            <p className="text-white/50 text-sm flex items-center gap-1">
              Hecho con <Heart className="h-4 w-4 text-primary fill-primary" /> por DigitalLocal MX
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
