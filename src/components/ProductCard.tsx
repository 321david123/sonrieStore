"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import ProductImagePlaceholder from "./ProductImagePlaceholder";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link href={`/producto/${product.slug}`} className="group block">
        <div className={`relative bg-white dark:bg-dark-card rounded-2xl overflow-hidden border border-black/5 dark:border-white/5 transition-shadow duration-300 ${product.comingSoon ? "opacity-75" : "hover:shadow-lg"}`}>
          {/* Image area */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <ProductImagePlaceholder
              name={product.name}
              color={product.colors[0]?.hex || "#7BA8CC"}
              category={product.category}
              imageSrc={product.images?.[0] || null}
            />

            {/* Coming soon overlay */}
            {product.comingSoon && (
              <div className="absolute inset-0 bg-white/60 dark:bg-dark-bg/60 flex items-center justify-center">
                <span className="bg-navy dark:bg-white text-white dark:text-dark-bg text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full">
                  Próximamente
                </span>
              </div>
            )}

            {!product.comingSoon && product.badge && (
              <div className="absolute top-3 left-3">
                <span className="bg-navy dark:bg-sky-sonrie text-white dark:text-dark-bg text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {product.badge}
                </span>
              </div>
            )}

            {/* Hover arrow */}
            {!product.comingSoon && (
              <div className="absolute bottom-3 right-3 w-9 h-9 bg-white dark:bg-dark-card rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                <span className="text-sm">↗</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 font-medium">
              {product.category}
            </p>
            <h3 className="font-bold text-sm mt-1 text-gray-900 dark:text-white leading-snug">
              {product.name}
            </h3>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1">
                {product.colors.map((color) => (
                  <span
                    key={color.hex}
                    className="w-3.5 h-3.5 rounded-full border border-black/10 dark:border-white/10"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
              <p className="font-bold text-navy dark:text-white text-sm">
                {formatPrice(product.price)}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
