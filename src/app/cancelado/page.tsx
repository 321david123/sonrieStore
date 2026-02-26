"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export default function CanceladoPage() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full text-center"
      >
        <p className="text-4xl font-black text-navy dark:text-white mb-4">Pago cancelado</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8">
          No te preocupes, tu carrito sigue intacto. Puedes intentar de nuevo cuando quieras. No se
          realizó ningún cargo.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/tienda"
            className="inline-flex items-center gap-2 bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            <ShoppingBag className="w-4 h-4" /> VOLVER A LA TIENDA
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 border-2 border-navy/20 dark:border-white/20 text-navy dark:text-white font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:border-navy/40 dark:hover:border-white/40 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> INICIO
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
