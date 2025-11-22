import { products } from "@/lib/data"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"

// En Next.js 15+, searchParams es una promesa que debe esperarse
export default async function ColeccionesPage(props: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const searchParams = await props.searchParams
  const category = typeof searchParams.categoria === "string" ? searchParams.categoria : null

  const filteredProducts = category
    ? products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    : products

  const categories = ["Todos", "Anillos", "Collares", "Pendientes", "Pulseras"]

  return (
    <div className="container px-4 md:px-6 py-12 md:py-20">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="font-serif text-4xl md:text-5xl">{category ? category : "Colección Completa"}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explora nuestra selección curada de joyería fina. Cada pieza es un testimonio de artesanía y belleza eterna.
        </p>
      </div>

      {/* Filtros simples */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16 text-sm uppercase tracking-widest font-medium border-b border-border/50 pb-4 w-full max-w-4xl mx-auto">
        {categories.map((c) => (
          <Link
            key={c}
            href={c === "Todos" ? "/colecciones" : `/colecciones?categoria=${c}`}
            className={`
              hover:text-foreground transition-colors pb-4 border-b-2 -mb-[17px]
              ${
                (c === "Todos" && !category) || (category === c)
                  ? "text-foreground border-foreground"
                  : "text-muted-foreground border-transparent"
              }
            `}
          >
            {c}
          </Link>
        ))}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">No se encontraron productos en esta categoría.</p>
          <Link href="/colecciones" className="text-foreground underline mt-4 block">
            Ver todos los productos
          </Link>
        </div>
      )}
    </div>
  )
}
