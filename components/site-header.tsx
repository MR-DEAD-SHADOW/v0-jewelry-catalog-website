import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Menú</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <SheetTitle className="font-serif text-2xl font-bold tracking-tighter mb-6">
                  Promesa de Angel
                </SheetTitle>
                <SheetDescription className="sr-only">Menú de navegación principal</SheetDescription>
                <nav className="flex flex-col gap-4">
                  <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
                    Inicio
                  </Link>
                  <Link href="/colecciones" className="text-lg font-medium hover:text-primary transition-colors">
                    Colecciones
                  </Link>
                  <Link
                    href="/colecciones?categoria=Anillos"
                    className="text-lg font-medium hover:text-primary transition-colors pl-4 border-l-2 border-muted"
                  >
                    Anillos
                  </Link>
                  <Link
                    href="/colecciones?categoria=Collares"
                    className="text-lg font-medium hover:text-primary transition-colors pl-4 border-l-2 border-muted"
                  >
                    Collares
                  </Link>
                  <Link
                    href="/colecciones?categoria=Pendientes"
                    className="text-lg font-medium hover:text-primary transition-colors pl-4 border-l-2 border-muted"
                  >
                    Pendientes
                  </Link>
                  <Link href="/contacto" className="text-lg font-medium hover:text-primary transition-colors mt-4">
                    Contacto
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Link href="/" className="font-serif text-2xl font-bold tracking-tighter leading-none">
            PROMESA DE ANGEL
          </Link>
        </div>

        <div className="flex items-center justify-end gap-4 md:gap-8">
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Inicio
            </Link>
            <Link href="/colecciones" className="hover:text-foreground transition-colors">
              Colecciones
            </Link>
            <Link href="/colecciones?categoria=Anillos" className="hover:text-foreground transition-colors">
              Anillos
            </Link>
            <Link href="/colecciones?categoria=Collares" className="hover:text-foreground transition-colors">
              Collares
            </Link>
            <Link href="/contacto" className="hover:text-foreground transition-colors">
              Contacto
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
