import type React from "react"
import { Button } from "@/components/ui/button"
import { Facebook, Instagram, Phone } from "lucide-react"
import Link from "next/link"

// Icono personalizado para TikTok
function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

// Icono personalizado para Mercado Libre (Handshake)
function MercadoLibreIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
      <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
    </svg>
  )
}

export default function ContactoPage() {
  const socialLinks = [
    {
      name: "WhatsApp",
      icon: Phone,
      href: "https://wa.me/1234567890", // Reemplazar con número real
      color: "hover:text-green-600",
      label: "Escríbenos directo",
    },
    {
      name: "Mercado Libre",
      icon: MercadoLibreIcon, // Usando icono genérico de "Chat" o similar para representar comercio
      href: "#",
      color: "hover:text-yellow-600",
      label: "Tienda Oficial",
      featured: true,
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "#",
      color: "hover:text-blue-600",
      label: "Síguenos",
    },
    {
      name: "Instagram",
      icon: Instagram,
      href: "#",
      color: "hover:text-pink-600",
      label: "Nuestras fotos",
    },
    {
      name: "TikTok",
      icon: TikTokIcon,
      href: "#",
      color: "hover:text-black dark:hover:text-white",
      label: "Videos virales",
    },
  ]

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24">
      <div className="text-center space-y-6 mb-16">
        <h1 className="font-serif text-4xl md:text-5xl">Conectemos</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Adquiere nuestras piezas exclusivas a través de Mercado Libre o contáctanos directamente por redes sociales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {socialLinks.map((social) => (
          <Link
            key={social.name}
            href={social.href}
            className={`group flex flex-col items-center justify-center p-8 border border-border bg-background hover:bg-muted/30 transition-all duration-300 ${
              social.featured ? "ring-1 ring-foreground/10 shadow-lg md:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div
              className={`p-4 rounded-full bg-muted mb-4 group-hover:scale-110 transition-transform duration-300 ${social.color}`}
            >
              <social.icon className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl mb-2">{social.name}</h3>
            <p className="text-sm text-muted-foreground">{social.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-20 text-center bg-muted/20 p-8 md:p-12 max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl mb-4">¿Dudas sobre envíos?</h2>
        <p className="text-muted-foreground mb-8">
          Todos nuestros envíos se procesan de forma segura a través de Mercado Envíos para garantizar que tu joya
          llegue perfecta.
        </p>
        <Button asChild size="lg" className="rounded-none tracking-widest">
          <Link href="#">VISITAR MERCADO LIBRE</Link>
        </Button>
      </div>
    </div>
  )
}
