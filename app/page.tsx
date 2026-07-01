import { Header } from "@/components/nail-salon/header"
import { HeroSection } from "@/components/nail-salon/hero-section"
import { ServicesSection } from "@/components/nail-salon/services-section"
import { GallerySection } from "@/components/nail-salon/gallery-section"
import { TestimonialsSection } from "@/components/nail-salon/testimonials-section"
import { ContactSection } from "@/components/nail-salon/contact-section"
import { Footer } from "@/components/nail-salon/footer"
import { FloatingWhatsApp } from "@/components/nail-salon/floating-whatsapp"

export default function NailSalonLanding() {
  return (
    <main>
      <Header />
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  )
}
