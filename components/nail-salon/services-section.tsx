import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { WhatsAppButton } from "./whatsapp-button"
import { BUSINESS_CONFIG, SERVICES } from "@/lib/config"

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-2 mb-4">
            Servicios Profesionales
          </h2>
          <p className="text-muted-foreground text-lg">
            Ofrecemos una amplia variedad de servicios para que tus uñas luzcan perfectas
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Card 
              key={index}
              className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-primary text-white text-sm font-semibold rounded-full">
                    Desde ${service.price}
                  </span>
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {service.description}
                </p>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            ¿No encuentras lo que buscas? Contáctanos para un servicio personalizado
          </p>
          <WhatsAppButton
            phoneNumber={BUSINESS_CONFIG.whatsapp}
            message="Hola, me gustaría conocer más sobre sus servicios"
            businessName={BUSINESS_CONFIG.name}
            className="bg-primary hover:bg-primary/90"
          >
            Consultar Servicios
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
