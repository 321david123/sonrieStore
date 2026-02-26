export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number; // MXN
  category: "playera" | "sudadera";
  sizes: string[];
  colors: { name: string; hex: string; unavailable?: boolean }[];
  images: string[];
  colorImages?: Record<string, string>;
  badge?: string;
  comingSoon?: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "playera-clasica",
    name: "Playera Sonríe Clásica",
    slug: "playera-sonrie-clasica",
    description:
      "Playera 100% algodón con el logo icónico de Sonríe México. Cómoda, fresca y perfecta para el día a día. Cada compra apoya directamente nuestras iniciativas comunitarias.",
    price: 349,
    category: "playera",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Blanco", hex: "#FFFFFF" },
      { name: "Negro", hex: "#1a1a1a", unavailable: true },
      { name: "Azul Cielo", hex: "#7BB4E3", unavailable: true },
    ],
    images: ["/products/sonrie_tshirt_enhanced.png"],
    badge: "Más vendida",
    featured: true,
  },
  {
    id: "playera-naturaleza",
    name: "Playera Sonríe Naturaleza",
    slug: "playera-sonrie-naturaleza",
    description:
      "Celebra nuestro compromiso con el medio ambiente. Estampado con motivos de reforestación y cuidado ambiental. Tela orgánica certificada.",
    price: 359,
    category: "playera",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Verde Bosque", hex: "#2D6A4F" },
      { name: "Crema", hex: "#FEFAE0" },
    ],
    images: ["/products/playera-naturaleza.webp"],
  },
  {
    id: "playera-comunidad",
    name: "Playera Sonríe Comunidad",
    slug: "playera-sonrie-comunidad",
    description:
      "Diseño que representa la unión y el trabajo en equipo. Perfecta para eventos, campañas de donación y actividades comunitarias.",
    price: 369,
    category: "playera",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Azul Marino", hex: "#1B3A5C" },
      { name: "Gris", hex: "#6B7280" },
    ],
    images: ["/products/playera-comunidad.webp"],
  },
  {
    id: "sudadera-clasica",
    name: "Sudadera Sonríe Clásica",
    slug: "sudadera-sonrie-clasica",
    description:
      "Sudadera tipo crew neck con el logo bordado de Sonríe. Interior afelpado, perfecta para los días frescos. Tu compra genera impacto real.",
    price: 599,
    category: "sudadera",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Azul Cielo", hex: "#7BB4E3" },
      { name: "Negro", hex: "#1a1a1a" },
      { name: "Blanco", hex: "#FFFFFF" },
    ],
    images: ["/products/black-classic-sudadera.png", "/products/gray-classic-sudadera.png"],
    colorImages: {
      "Negro": "/products/black-classic-sudadera.png",
      "Azul Cielo": "/products/gray-classic-sudadera.png",
      "Blanco": "/products/gray-classic-sudadera.png",
    },
    badge: "Nueva",
    featured: true,
  },
  {
    id: "sudadera-hoodie",
    name: "Sudadera Sonríe Hoodie",
    slug: "sudadera-sonrie-hoodie",
    description:
      "Hoodie con capucha y bolsillo canguro. Diseño estampado con el slogan 'Haz la diferencia'. Tela premium de gramaje alto.",
    price: 649,
    category: "sudadera",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Negro", hex: "#1a1a1a" },
    ],
    images: ["/products/black-hoodie.png"],
    featured: true,
  },
  {
    id: "sudadera-premium",
    name: "Sudadera Sonríe Premium",
    slug: "sudadera-sonrie-premium",
    description:
      "Edición limitada con diseño exclusivo. Bordado detallado, tela de alta calidad y corte oversize. Para quienes quieren destacar con causa.",
    price: 749,
    category: "sudadera",
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Beige", hex: "#D4A574" },
      { name: "Negro", hex: "#1a1a1a" },
    ],
    images: ["/products/sudadera-premium.webp"],
    badge: "Edición Limitada",
  },
  {
    id: "sudadera-zip",
    name: "Sudadera Sonríe Zip",
    slug: "sudadera-sonrie-zip",
    description:
      "Sudadera con cierre completo y dos bolsillos laterales. Logo Sonríe en el pecho. Versátil y cómoda para cualquier ocasión.",
    price: 679,
    category: "sudadera",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Azul Marino", hex: "#1B3A5C" },
      { name: "Gris Melange", hex: "#9CA3AF" },
    ],
    images: ["/products/sudadera-zip.webp"],
  },
  {
    id: "playera-colores",
    name: "Playera Sonríe Colores",
    slug: "playera-sonrie-colores",
    description:
      "Edición especial multicolor inspirada en la diversidad de nuestras comunidades. Diseño vibrante que refleja la alegría de Sonríe.",
    price: 379,
    category: "playera",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Multicolor", hex: "#FF6B6B" },
      { name: "Blanco", hex: "#FFFFFF" },
    ],
    images: [],
    badge: "Próximamente",
    comingSoon: true,
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "todos") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
