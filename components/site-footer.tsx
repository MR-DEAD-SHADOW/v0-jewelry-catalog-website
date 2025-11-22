import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container px-4 py-16 md:px-6 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-medium">PROMESA DE ANGEL</h3>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Artesanía excepcional y diseño atemporal. Creamos piezas que cuentan historias y perduran por
              generaciones.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-widest uppercase">Joyas</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/colecciones?categoria=Anillos" className="hover:text-foreground transition-colors">
                  Anillos
                </Link>
              </li>
              <li>
                <Link href="/colecciones?categoria=Collares" className="hover:text-foreground transition-colors">
                  Collares
                </Link>
              </li>
              <li>
                <Link href="/colecciones?categoria=Pendientes" className="hover:text-foreground transition-colors">
                  Pendientes
                </Link>
              </li>
              <li>
                <Link href="/colecciones?categoria=Pulseras" className="hover:text-foreground transition-colors">
                  Pulseras
                </Link>
              </li>
              <li>
                <Link href="/colecciones" className="hover:text-foreground transition-colors">
                  Compromiso
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-widest uppercase">La Marca</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/sobre-nosotros" className="hover:text-foreground transition-colors">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link href="/artesania" className="hover:text-foreground transition-colors">
                  Artesanía
                </Link>
              </li>
              <li>
                <Link href="/sostenibilidad" className="hover:text-foreground transition-colors">
                  Sostenibilidad
                </Link>
              </li>
              <li>
                <Link href="/prensa" className="hover:text-foreground transition-colors">
                  Prensa
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold tracking-widest uppercase">Atención al Cliente</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/contacto" className="hover:text-foreground transition-colors">
                  Contáctanos
                </Link>
              </li>
              <li>
                <Link href="/cuidado" className="hover:text-foreground transition-colors">
                  Cuidado de Joyas
                </Link>
              </li>
              <li>
                <Link href="/envios" className="hover:text-foreground transition-colors">
                  Envíos y Devoluciones
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-foreground transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-muted-foreground">&copy; 2025 Promesa de Angel. Todos los derechos reservados.</p>
          <div className="flex gap-8 text-xs text-muted-foreground">
            <Link href="/privacidad" className="hover:text-foreground transition-colors">
              Política de Privacidad
            </Link>
            <Link href="/terminos" className="hover:text-foreground transition-colors">
              Términos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
