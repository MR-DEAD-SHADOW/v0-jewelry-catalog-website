import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/producto/${product.id}`} className="group block space-y-4">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product.isNew && (
          <Badge className="absolute left-2 top-2 z-10 bg-white text-black hover:bg-white/90 uppercase tracking-widest text-[10px] px-2 py-1 rounded-none border-none">
            Nuevo
          </Badge>
        )}
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
      </div>
      <div className="flex flex-col items-center text-center space-y-1">
        <h3 className="font-serif text-lg text-foreground group-hover:text-muted-foreground transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground uppercase tracking-wider text-[11px]">{product.category}</p>
        <p className="text-sm font-medium mt-1">${product.price.toLocaleString()} USD</p>
      </div>
    </Link>
  )
}
