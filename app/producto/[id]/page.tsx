import Link from "next/link"
import { notFound } from "next/navigation"
import { products } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Phone, Mail, ShieldCheck, Truck } from "lucide-react"
import { ProductGallery } from "@/components/product-gallery"

export default async function ProductoPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const product = products.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  const whatsappMessage = encodeURIComponent(
    `Hola, estoy interesado en el producto: ${product.name} ($${product.price})`,
  )
  const whatsappLink = `https://wa.me/1234567890?text=${whatsappMessage}`

  const productImages = product.images && product.images.length > 0 ? product.images : [product.image]

  return (
    <div className="container px-4 md:px-6 py-12 animate-in fade-in duration-500">
      {/* Imagen */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <ProductGallery images={productImages} name={product.name} />

        {/* Detalles */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="space-y-2">
            <span className="text-sm uppercase tracking-widest text-muted-foreground">{product.category}</span>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground">{product.name}</h1>
            <p className="text-2xl font-medium text-foreground/90 mt-4">${product.price.toLocaleString()} USD</p>
          </div>

          <div className="w-20 h-px bg-border" />

          <p className="text-muted-foreground leading-relaxed text-lg">{product.description}</p>

          <div className="space-y-4 pt-4">
            <Button
              asChild
              size="lg"
              className="w-full md:w-auto rounded-none px-8 py-6 text-base tracking-widest uppercase"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-4 w-4" /> Consultar por WhatsApp
              </a>
            </Button>
            <p className="text-xs text-muted-foreground text-center md:text-left">
              Consulta disponibilidad y tallas directamente con un asesor.
            </p>
          </div>

          {/* Garantías */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border">
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
              <ShieldCheck className="h-6 w-6 text-muted-foreground" />
              <span className="text-xs font-medium uppercase tracking-wider">Autenticidad Garantizada</span>
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
              <Truck className="h-6 w-6 text-muted-foreground" />
              <span className="text-xs font-medium uppercase tracking-wider">Envío Asegurado</span>
            </div>
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
              <Mail className="h-6 w-6 text-muted-foreground" />
              <span className="text-xs font-medium uppercase tracking-wider">Soporte Personalizado</span>
            </div>
          </div>
        </div>
      </div>

      {/* Existing back link */}
      <Link
        href="/colecciones"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Volver a la colección
      </Link>
    </div>
  )
}
