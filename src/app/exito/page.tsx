"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ExitoPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full text-center"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 mb-5">
          <Check className="w-7 h-7 text-green-600" />
        </div>

        <h1 className="text-2xl font-black uppercase tracking-tight text-navy dark:text-white">
          ¡Gracias por tu compra!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-3 text-sm leading-relaxed">
          Tu pedido fue procesado exitosamente. Recibirás un correo con los detalles de tu envío.
          Gracias por apoyar a Sonríe México.
        </p>

        <div className="bg-sky-sonrie/20 dark:bg-sky-sonrie/10 rounded-xl p-4 mt-6 mb-8">
          <p className="text-xs text-navy dark:text-sky-sonrie font-medium">
            Tu pedido será enviado en 3-5 días hábiles.
          </p>
        </div>

        <Link
          href="/tienda"
          className="inline-flex items-center gap-2 bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity"
        >
          SEGUIR COMPRANDO <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
