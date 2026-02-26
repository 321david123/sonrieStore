"use client";

import Image from "next/image";

interface Props {
  name: string;
  color: string;
  category: "playera" | "sudadera";
  large?: boolean;
  imageSrc?: string | null;
}

export default function ProductImagePlaceholder({
  name,
  color,
  category,
  large,
  imageSrc,
}: Props) {
  if (imageSrc) {
    return (
      <div className="relative w-full h-full bg-white dark:bg-gray-900/20">
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-contain"
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"}
        />
      </div>
    );
  }

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{
        backgroundColor: `${color}18`,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        className={`${large ? "w-40 h-40" : "w-20 h-20"} opacity-[0.08]`}
        fill={color}
      >
        {category === "playera" ? (
          <path d="M30 20L20 35L30 40V80H70V40L80 35L70 20H60C60 25 55 30 50 30S40 25 40 20H30Z" />
        ) : (
          <path d="M25 15L15 35L25 40V85H75V40L85 35L75 15H65C65 22 58 28 50 28S35 22 35 15H25ZM25 40V45L30 42V85H25V40ZM75 40V45L70 42V85H75V40Z" />
        )}
      </svg>
      <span
        className={`${large ? "text-sm" : "text-[8px]"} font-black uppercase tracking-[0.2em] opacity-[0.08] mt-2 text-center px-4`}
        style={{ color }}
      >
        {name}
      </span>
    </div>
  );
}
