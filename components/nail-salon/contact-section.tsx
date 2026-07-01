import { MapPin, Clock, Phone, Instagram, Facebook } from "lucide-react"
import { WhatsAppButton } from "./whatsapp-button"
import { BUSINESS_CONFIG } from "@/lib/config"

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Contáctanos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-2 mb-4">
            ¿Lista Para Lucir Unas Uñas Increíbles?
          </h2>
          <p className="text-muted-foreground text-lg">
            Agenda tu cita hoy y déjanos consentirte
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Ubicación</h3>
                  <p className="text-muted-foreground">{BUSINESS_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Horario</h3>
                  <div className="text-muted-foreground space-y-1">
                    {BUSINESS_CONFIG.schedule.map((item, index) => (
                      <p key={index}>
                        <span className="font-medium">{item.days}:</span> {item.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Teléfono / WhatsApp</h3>
                  <a 
                    href={`tel:+${BUSINESS_CONFIG.whatsapp}`}
                    className="text-primary hover:underline"
                  >
                    +{BUSINESS_CONFIG.whatsapp.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '$1 $2 $3 $4')}
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="pt-4">
                <h3 className="font-semibold text-foreground mb-3">Síguenos</h3>
                <div className="flex gap-3">
                  {BUSINESS_CONFIG.social.instagram && (
                    <a
                      href={BUSINESS_CONFIG.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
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
                      className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl font-serif font-bold mb-4">
                ¡Agenda Tu Cita Ahora!
              </h3>
              <p className="text-white/90 mb-6">
                Escríbenos por WhatsApp y te atenderemos de inmediato. ¡No esperes más para lucir unas uñas increíbles!
              </p>
              <WhatsAppButton
                phoneNumber={BUSINESS_CONFIG.whatsapp}
                message={BUSINESS_CONFIG.whatsappMessage}
                businessName={BUSINESS_CONFIG.name}
                className="bg-white text-primary hover:bg-white/90 hover:text-primary shadow-lg"
                size="lg"
              >
                👉 Agendar por WhatsApp
              </WhatsAppButton>
              <p className="text-white/70 text-sm mt-4">
                Respuesta inmediata garantizada
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
