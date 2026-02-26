"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

const featured = getFeaturedProducts();

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative bg-sonrie-section overflow-hidden pt-16">
        {/* Decorative circles like the original site */}
        <div className="deco-circle w-20 h-20 top-28 left-6 hidden md:block" />
        <div className="deco-circle w-12 h-12 top-44 left-24 hidden md:block" />
        <div className="deco-circle w-28 h-28 bottom-16 right-10 hidden md:block" />
        <div className="deco-circle w-10 h-10 top-36 right-28 hidden md:block" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-navy dark:text-white leading-[1.05]"
              >
                La tienda de{" "}
                <span className="text-multi">Sonríe</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mt-5 text-lg text-navy/70 dark:text-gray-300 leading-relaxed max-w-lg"
              >
                Formar parte de <strong>Sonríe</strong> significa contribuir con tu granito de arena.
                Cada playera y sudadera que compras apoya directamente nuestras campañas, donaciones
                y proyectos comunitarios en todo México.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Link
                  href="/tienda"
                  className="bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity"
                >
                  VER COLECCIÓN
                </Link>
                <a
                  href="https://sonriemexico.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-navy/20 dark:border-white/20 text-navy dark:text-white font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:border-navy/40 dark:hover:border-white/40 transition-colors"
                >
                  CONOCE SONRÍE
                </a>
              </motion.div>
            </div>

            {/* Logo / visual side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-white/30 dark:bg-white/5 flex items-center justify-center shrink-0">
                  <Image
                    src="/sonrielogopng.png"
                    alt="Sonríe México"
                    width={180}
                    height={180}
                    className="w-36 sm:w-44 md:w-48 h-auto dark:invert"
                  />
                </div>
                <div className="deco-circle w-14 h-14 -top-4 -right-4" />
                <div className="deco-circle w-8 h-8 -bottom-2 -left-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Productos destacados ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-10"
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-navy dark:text-white"
          >
            Súmate a las <span className="text-multi">iniciativas.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="mt-2 text-gray-500 dark:text-gray-400 max-w-md"
          >
            Los favoritos de nuestra comunidad. Cada compra genera impacto real.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/tienda"
            className="inline-flex items-center gap-2 text-navy dark:text-sky-sonrie font-semibold text-sm tracking-wide hover:gap-3 transition-all"
          >
            VER TODO EL CATÁLOGO <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* ── Qué es Sonríe ── */}
      <section className="bg-sonrie-section paper-edge-top overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="deco-circle w-24 h-24 -top-8 right-20 hidden md:block" />
          <div className="deco-circle w-14 h-14 bottom-10 left-8 hidden md:block" />

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-navy dark:text-white">
                ¿Por qué comprar aquí?
              </h2>
              <div className="mt-6 space-y-4">
                <p className="text-navy/70 dark:text-gray-300 leading-relaxed">
                  <strong>No es solo ropa.</strong> Cada peso que inviertes se convierte en acción
                  directa: donaciones de ropa, reforestación, juguetes para niños, croquetas para
                  perritos y mucho más.
                </p>
                <p className="text-navy/70 dark:text-gray-300 leading-relaxed">
                  Somos una red de jóvenes en todo México organizando campañas, torneos y charlas.
                  Cuando compras una playera de Sonríe, estás diciendo{" "}
                  <strong>&ldquo;yo también quiero hacer la diferencia.&rdquo;</strong>
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="https://sonriemexico.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity inline-block"
                >
                  CONOCE NUESTRA MISIÓN
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: "1,500+", label: "Prendas donadas" },
                { number: "300+", label: "Juguetes entregados" },
                { number: "1,000+", label: "Niños beneficiados" },
                { number: "20+", label: "Campañas Realizadas" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/40 dark:bg-white/5 rounded-2xl p-5 text-center"
                >
                  <p className="text-2xl font-black text-navy dark:text-white">{stat.number}</p>
                  <p className="text-xs text-navy/60 dark:text-gray-400 mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-navy dark:text-white">
            Sé parte de Sonríe.
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 leading-relaxed">
            Si te interesa apoyar proyectos sociales, campañas de donación, o simplemente quieres
            vestir con causa — estás en el lugar correcto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              href="/tienda"
              className="bg-navy dark:bg-white text-white dark:text-dark-bg font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:opacity-90 transition-opacity"
            >
              IR A LA TIENDA
            </Link>
            <a
              href="https://chat.whatsapp.com/EVDJWwduoSY5h7GKEu5VW6"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-navy/20 dark:border-white/20 text-navy dark:text-white font-bold py-3 px-7 rounded-full text-sm tracking-wide hover:border-navy/40 dark:hover:border-white/40 transition-colors"
            >
              INVOLÚCRATE
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
