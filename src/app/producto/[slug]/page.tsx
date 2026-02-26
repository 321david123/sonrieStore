"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ShoppingBag, Check, Truck, Shield, Undo2 } from "lucide-react";
import Link from "next/link";
import { getProductBySlug, products, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import ProductImagePlaceholder from "@/components/ProductImagePlaceholder";

export default function ProductoPage() {
  const params = useParams();
  const product = getProductBySlug(params.slug as string);

  if (!product) {
    return (
      <div className="pt-24 pb-20 text-center min-h-screen flex flex-col items-center justify-center">
        <p className="text-4xl mb-4 font-black text-navy dark:text-white">404</p>
        <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
          El producto que buscas no existe o fue removido.
        </p>
        <Link
          href="/tienda"
          className="inline-flex items-center gap-2 text-navy dark:text-sky-sonrie font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Volver a la tienda
        </Link>
      </div>
    );
  }

  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0].name);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const activeColorHex =
    product.colors.find((c) => c.name === selectedColor)?.hex || product.colors[0].hex;

  const activeImageSrc =
    product.colorImages?.[selectedColor] ?? product.images?.[0] ?? null;

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-navy dark:hover:text-white transition-colors uppercase tracking-wider font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Volver
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-dark-card border border-black/5 dark:border-white/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImageSrc || "placeholder"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <ProductImagePlaceholder
                  name={product.name}
                  color={activeColorHex}
                  category={product.category}
                  large
                  imageSrc={activeImageSrc}
                />
              </motion.div>
            </AnimatePresence>
            {product.badge && (
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-navy dark:bg-sky-sonrie text-white dark:text-dark-bg text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  {product.badge}
                </span>
              </div>
            )}
          </div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">
              {product.category}
            </p>

            <h1 className="text-2xl sm:text-3xl font-black text-navy dark:text-white mt-2 uppercase tracking-tight">
              {product.name}
            </h1>

            <p className="text-2xl font-black text-navy dark:text-white mt-4">
              {formatPrice(product.price)}
              <span className="text-xs font-medium text-gray-400 ml-2">MXN</span>
            </p>

            <p className="text-gray-500 dark:text-gray-400 mt-5 leading-relaxed text-sm">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
                Color — <span className="text-navy dark:text-white">{selectedColor}</span>
              </p>
              <div className="flex gap-2.5 flex-wrap">
                {product.colors.map((color) => (
                  <div key={color.hex} className="relative group">
                    <button
                      onClick={() => !color.unavailable && setSelectedColor(color.name)}
                      title={color.unavailable ? `${color.name} — No disponible` : color.name}
                      disabled={color.unavailable}
                      className={`w-9 h-9 rounded-full border-2 transition-all duration-150 relative ${
                        color.unavailable
                          ? "opacity-40 cursor-not-allowed border-black/10 dark:border-white/10"
                          : selectedColor === color.name
                          ? "border-navy dark:border-white scale-110 shadow-md cursor-pointer"
                          : "border-black/10 dark:border-white/10 hover:scale-105 cursor-pointer"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {color.unavailable && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-500" stroke="currentColor" strokeWidth="2.5">
                            <line x1="4" y1="4" x2="20" y2="20" />
                            <line x1="20" y1="4" x2="4" y2="20" />
                          </svg>
                        </span>
                      )}
                    </button>
                    {/* Tooltip */}
                    {color.unavailable && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-medium px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        No disponible
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
                Talla{selectedSize ? ` — ${selectedSize}` : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl text-xs font-bold transition-all duration-150 ${
                      selectedSize === size
                        ? "bg-navy dark:bg-white text-white dark:text-dark-bg"
                        : "bg-white dark:bg-dark-card text-gray-600 dark:text-gray-400 border border-black/5 dark:border-white/5 hover:border-navy/30 dark:hover:border-white/30"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            {product.comingSoon ? (
              <div className="w-full mt-8 bg-gray-100 dark:bg-dark-card text-gray-400 font-bold py-3.5 px-8 rounded-full text-sm tracking-wide text-center">
                PRÓXIMAMENTE
              </div>
            ) : (
              <>
                <button
                  onClick={handleAddToCart}
                  disabled={!selectedSize}
                  className={`w-full mt-8 font-bold py-3.5 px-8 rounded-full text-sm tracking-wide transition-all flex items-center justify-center gap-2 ${
                    added
                      ? "bg-green-600 text-white"
                      : !selectedSize
                      ? "bg-gray-100 dark:bg-dark-card text-gray-300 dark:text-gray-600 cursor-not-allowed"
                      : "bg-navy dark:bg-white text-white dark:text-dark-bg hover:opacity-90 active:scale-[0.98]"
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" /> AGREGADO
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> AGREGAR AL CARRITO
                    </>
                  )}
                </button>
                {!selectedSize && (
                  <p className="text-[11px] text-gray-400 text-center mt-2">
                    Selecciona una talla para continuar
                  </p>
                )}
              </>
            )}

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: <Truck className="w-4 h-4" />, label: "Envío a todo México" },
                { icon: <Shield className="w-4 h-4" />, label: "Pago seguro" },
                { icon: <Undo2 className="w-4 h-4" />, label: "Cambios gratis" },
              ].map((b) => (
                <div
                  key={b.label}
                  className="text-center p-3 rounded-xl bg-gray-100 dark:bg-dark-card border border-black/5 dark:border-white/10"
                >
                  <div className="text-gray-500 dark:text-gray-300 flex justify-center mb-1">{b.icon}</div>
                  <p className="text-[10px] text-gray-500 dark:text-gray-300 font-medium">{b.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="text-xl font-black uppercase tracking-tight text-navy dark:text-white mb-8">
              También te puede gustar
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
