"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const categories = [
  { value: "todos", label: "Todos" },
  { value: "playera", label: "Playeras" },
  { value: "sudadera", label: "Sudaderas" },
];

const sortOptions = [
  { value: "featured", label: "Destacados" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
  { value: "name", label: "Nombre A-Z" },
];

export default function TiendaContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categoria") || "todos";

  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    const result =
      category === "todos" ? [...products] : products.filter((p) => p.category === category);

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [category, sortBy]);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-navy dark:text-white">
            Nuestra <span className="text-multi">Colección</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-md text-sm">
            Playeras y sudaderas con causa. Moda que genera impacto real.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  category === cat.value
                    ? "bg-navy dark:bg-white text-white dark:text-dark-bg"
                    : "bg-white dark:bg-dark-card text-gray-500 dark:text-gray-400 border border-black/5 dark:border-white/5 hover:text-navy dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-full bg-white dark:bg-dark-card border border-black/5 dark:border-white/5 text-xs text-gray-600 dark:text-gray-400 outline-none"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-gray-400 mb-6">
          {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={category + sortBy}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
