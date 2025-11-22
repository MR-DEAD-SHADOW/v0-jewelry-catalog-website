export interface Product {
  id: string
  name: string
  category: "Anillos" | "Collares" | "Pendientes" | "Pulseras"
  price: number
  image: string
  images: string[] // Added support for multiple images
  description: string
  isNew?: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Anillo Éternité Oro",
    category: "Anillos",
    price: 1250,
    image: "/gold-ring-luxury.jpg",
    images: [
      "/gold-ring-luxury.jpg",
      "/gold-ring-detail-macro.jpg",
      "/gold-ring-on-finger.jpg",
      "/gold-ring-side.png",
    ],
    description:
      "Anillo de oro de 18k con diseño entrelazado, símbolo de la eternidad. Acabado pulido a mano por nuestros maestros artesanos. Disponible en tallas 4-10.",
    isNew: true,
  },
  {
    id: "2",
    name: "Collar Perla Imperial",
    category: "Collares",
    price: 890,
    image: "/pearl-necklace-luxury.jpg",
    images: ["/pearl-necklace-luxury.jpg", "/pearl-necklace-detail.jpg", "/woman-wearing-pearl-necklace.jpg"],
    description:
      "Perla cultivada de los Mares del Sur suspendida en una delicada cadena de oro blanco de 14k. Una pieza clásica reinventada.",
  },
  {
    id: "3",
    name: "Pendientes Diamante Solitario",
    category: "Pendientes",
    price: 2100,
    image: "/sparkling-diamond-earrings.png",
    images: ["/sparkling-diamond-earrings.png", "/diamond-earring-macro.jpg", "/earrings-on-model.jpg"],
    description:
      "Clásicos pendientes de diamante talla brillante de 0.5 quilates cada uno. Certificado de autenticidad incluido.",
    isNew: true,
  },
  {
    id: "4",
    name: "Pulsera Tennis Zafiro",
    category: "Pulseras",
    price: 3400,
    image: "/sapphire-bracelet.jpg",
    images: ["/sapphire-bracelet.jpg", "/sapphire-bracelet-clasp.jpg", "/sapphire-bracelet-on-wrist.jpg"],
    description:
      "Elegante pulsera tennis con zafiros azules naturales engarzados en platino. Cierre de seguridad oculto.",
  },
  {
    id: "5",
    name: "Anillo Signet Ónix",
    category: "Anillos",
    price: 950,
    image: "/onyx-signet-ring.jpg",
    images: ["/onyx-signet-ring.jpg", "/onyx-ring-detail.jpg"],
    description:
      "Anillo estilo sello con piedra de ónix negro y detalles grabados a mano. Un diseño audaz y sofisticado.",
  },
  {
    id: "6",
    name: "Gargantilla Minimalista",
    category: "Collares",
    price: 450,
    image: "/gold-choker-necklace.jpg",
    images: ["/gold-choker-necklace.jpg", "/gold-choker-detail.jpg"],
    description: "Gargantilla rígida de oro amarillo, perfecta para un look moderno y sofisticado. Ajustable.",
  },
  {
    id: "7",
    name: "Pendientes Gota Esmeralda",
    category: "Pendientes",
    price: 1800,
    image: "/emerald-earrings.jpg",
    images: ["/emerald-earrings.jpg", "/emerald-earrings-detail.jpg"],
    description: "Esmeraldas colombianas en corte gota rodeadas de pequeños diamantes. Inspirados en la naturaleza.",
  },
  {
    id: "8",
    name: "Anillo Promesa Rosa",
    category: "Anillos",
    price: 1100,
    image: "/rose-gold-ring.png",
    images: ["/rose-gold-ring.png", "/rose-gold-diamond-ring.jpg"],
    description: "Oro rosa de 18k con un delicado diamante rosa central. La máxima expresión del romanticismo moderno.",
  },
]
