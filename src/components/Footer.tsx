import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-navy dark:bg-dark-bg text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <span className="inline-block mb-4 w-[120px] h-8 relative">
              <Image
                src="/sonrielogopng.png"
                alt="Sonríe"
                fill
                className="object-contain object-left brightness-0 invert"
              />
            </span>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Somos una red de jóvenes comprometidos con mejorar el medio ambiente y nuestra
              comunidad. Cada compra en nuestra tienda apoya directamente nuestras iniciativas.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">
              Tienda
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "/tienda", label: "Todos los productos" },
                { href: "/tienda?categoria=playera", label: "Playeras" },
                { href: "/tienda?categoria=sudadera", label: "Sudaderas" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">
              Sonríe México
            </h3>
            <ul className="space-y-2.5">
              {[
                { href: "https://sonriemexico.org", label: "Sitio principal" },
                { href: "https://sonriemexico.org/#proyectos", label: "Proyectos" },
                { href: "https://sonriemexico.org/#unete", label: "Únete" },
                {
                  href: "https://www.instagram.com/sonrie_mexicoo",
                  label: "Instagram",
                },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Sonríe México. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
