"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WhatsAppButtonProps {
  phoneNumber: string
  message: string
  businessName: string
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
  className?: string
  children?: React.ReactNode
}

export function WhatsAppButton({
  phoneNumber,
  message,
  businessName,
  variant = "default",
  size = "lg",
  className = "",
  children,
}: WhatsAppButtonProps) {
  const encodedMessage = encodeURIComponent(
    message || `Hola, quiero agendar un servicio en ${businessName}`
  )
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  return (
    <Button
      asChild
      variant={variant}
      size={size}
      className={`gap-2 ${className}`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contactar a ${businessName} por WhatsApp`}
      >
        <MessageCircle className="h-5 w-5" />
        {children || "Agendar por WhatsApp"}
      </a>
    </Button>
  )
}
