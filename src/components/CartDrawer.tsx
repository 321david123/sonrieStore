"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, totalPrice, totalItems } =
    useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          })),
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      alert("Error al procesar el pago. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-dark-bg z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-gray-800 dark:text-gray-100" />
                <h2 className="font-bold text-lg text-gray-900 dark:text-white">Tu Carrito</h2>
                {totalItems > 0 && (
                  <span className="bg-navy dark:bg-sky-sonrie text-white dark:text-dark-bg text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 text-gray-300 dark:text-gray-500 mb-3" />
                  <p className="text-gray-500 dark:text-gray-300 font-medium text-sm">
                    Tu carrito está vacío
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => {
                    const colorHex =
                      item.product.colors.find((c) => c.name === item.color)?.hex || "#7BA8CC";
                    const imageSrc =
                      item.product.colorImages?.[item.color] ??
                      item.product.images?.[0] ??
                      null;
                    return (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-3 bg-gray-50 dark:bg-dark-card rounded-xl p-3"
                      >
                        <div
                          className="w-16 h-16 rounded-lg flex-shrink-0 overflow-hidden relative"
                          style={{ backgroundColor: `${colorHex}18` }}
                        >
                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={item.product.name}
                              fill
                              className="object-contain"
                              sizes="64px"
                            />
                          ) : null}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs text-gray-900 dark:text-white truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] text-gray-500 dark:text-gray-300 mt-0.5">
                            {item.size} · {item.color}
                          </p>
                          <p className="font-bold text-xs text-navy dark:text-sky-sonrie mt-1">
                            {formatPrice(item.product.price)}
                          </p>

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.quantity - 1
                                )
                              }
                              className="w-6 h-6 rounded-full bg-gray-200 dark:bg-dark-bg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-5 text-center text-gray-900 dark:text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.size,
                                  item.color,
                                  item.quantity + 1
                                )
                              }
                              className="w-6 h-6 rounded-full bg-gray-200 dark:bg-dark-bg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() =>
                                removeItem(item.product.id, item.size, item.color)
                              }
                              className="ml-auto p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-400 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-black/10 dark:border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">Total</span>
                  <span className="text-xl font-black text-navy dark:text-white">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3.5 px-6 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "PROCESANDO..." : "PAGAR CON STRIPE"}
                </button>
                <p className="text-[11px] text-center text-gray-400 dark:text-gray-400">
                  Pago seguro procesado por Stripe
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
