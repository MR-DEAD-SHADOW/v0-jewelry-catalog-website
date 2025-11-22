import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-muted/20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-jewelry-model-elegant-gold-necklace.jpg"
            alt="Colección exclusiva de Promesa de Angel"
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="relative z-10 container px-4 md:px-6 text-center text-white space-y-8 animate-fade-in-up">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight drop-shadow-md">
            Elegancia Atemporal
          </h1>
          <p className="mx-auto max-w-[600px] text-lg md:text-xl font-light text-white/90 drop-shadow-sm">
            Descubre piezas únicas diseñadas para contar tu historia. Artesanía excepcional en cada detalle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-black hover:bg-white/90 border-none rounded-none px-8 py-6 text-base tracking-widest uppercase font-medium"
            >
              <Link href="/colecciones">Ver Colección</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-transparent text-white border-white hover:bg-white/10 rounded-none px-8 py-6 text-base tracking-widest uppercase font-medium backdrop-blur-sm"
            >
              <Link href="/contacto">Consultar Personalización</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categorías Destacadas */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <span className="text-sm font-medium tracking-widest uppercase text-muted-foreground">Nuestras Piezas</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">Categorías</h2>
            <div className="w-20 h-px bg-border mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Categoría 1 */}
            <Link
              href="/colecciones?categoria=Anillos"
              className="group relative aspect-[3/4] overflow-hidden bg-muted"
            >
              <Image
                src="/gold-diamond-ring-macro-luxury.jpg"
                alt="Anillos"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-serif text-2xl text-white tracking-wide mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                  Anillos
                </h3>
                <span className="inline-flex items-center text-sm text-white/0 transition-all duration-500 group-hover:text-white/90 group-hover:translate-y-0 uppercase tracking-widest border-b border-white/50 pb-1">
                  Explorar <ArrowRight className="ml-2 h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Categoría 2 */}
            <Link
              href="/colecciones?categoria=Collares"
              className="group relative aspect-[3/4] overflow-hidden bg-muted md:-mt-16"
            >
              <Image
                src="/gold-necklace-luxury-fashion.jpg"
                alt="Collares"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-serif text-2xl text-white tracking-wide mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                  Collares
                </h3>
                <span className="inline-flex items-center text-sm text-white/0 transition-all duration-500 group-hover:text-white/90 group-hover:translate-y-0 uppercase tracking-widest border-b border-white/50 pb-1">
                  Explorar <ArrowRight className="ml-2 h-3 w-3" />
                </span>
              </div>
            </Link>

            {/* Categoría 3 */}
            <Link
              href="/colecciones?categoria=Pendientes"
              className="group relative aspect-[3/4] overflow-hidden bg-muted"
            >
              <Image
                src="/diamond-earrings-luxury-elegant.jpg"
                alt="Pendientes"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="font-serif text-2xl text-white tracking-wide mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                  Pendientes
                </h3>
                <span className="inline-flex items-center text-sm text-white/0 transition-all duration-500 group-hover:text-white/90 group-hover:translate-y-0 uppercase tracking-widest border-b border-white/50 pb-1">
                  Explorar <ArrowRight className="ml-2 h-3 w-3" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Sección Destacada / Manifiesto */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 lg:order-1">
              <span className="text-sm font-medium tracking-widest uppercase text-muted-foreground">Artesanía</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground">
                La belleza reside en los detalles
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Cada pieza de Promesa de Angel es creada a mano por maestros artesanos, utilizando solo los materiales
                más finos y éticos. No solo vendemos joyas, creamos legados.
              </p>
              <div className="pt-4">
                <Link
                  href="/sobre-nosotros"
                  className="inline-flex items-center text-foreground font-medium hover:text-muted-foreground transition-colors border-b border-foreground pb-1"
                >
                  Nuestra Historia <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-square lg:aspect-[4/3] overflow-hidden bg-muted order-1 lg:order-2">
              <Image
                src="/jewelry-craftsman-making-ring-close-up.jpg"
                alt="Artesano trabajando"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 border-t border-border/50">
        <div className="container px-4 md:px-6 text-center max-w-2xl mx-auto space-y-8">
          <h2 className="font-serif text-3xl">Únete a Promesa de Angel</h2>
          <p className="text-muted-foreground">
            Recibe acceso exclusivo a nuevas colecciones, eventos privados y consejos de cuidado para tus joyas.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 bg-transparent border-b border-border px-3 py-2 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
            <Button type="submit" className="rounded-none px-8 tracking-widest uppercase">
              Suscribirse
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
