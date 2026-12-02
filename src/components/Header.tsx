"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="relative z-50 flex items-center justify-between border-b border-[#3b382f] bg-[#11110f] px-8 py-6">
      <Link
        href="/"
        className="text-2xl font-semibold tracking-[0.2em] text-[#e8e3d8]"
      >
        Aurora
      </Link>

      <nav className="hidden items-center gap-8 md:flex">
        <Link
          href="/"
          className="text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
        >
          Inicio
        </Link>

        <Link
          href="/#guias"
          className="text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
        >
          Guías
        </Link>

        <Link
          href="/#sobre-aurora"
          className="text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
        >
          Sobre Aurora
        </Link>
      </nav>

      {/* Botón para móvil */}
      <button
        type="button"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-expanded={menuAbierto}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        className="rounded border border-[#3b382f] px-5 py-3 text-base tracking-wide text-[#c5b89d] transition-colors hover:border-[#a69b80] hover:text-[#f0ece4] md:hidden"
      >
        {menuAbierto ? "Cerrar menú ✕" : "Abrir menú ☰"}
      </button>

      {/* Menú desplegable para móvil */}
      {menuAbierto && (
        <nav className="absolute right-6 top-full mt-3 flex min-w-56 flex-col border border-[#3b382f] bg-[#171713] p-5 shadow-xl md:hidden">
          <Link
            href="/"
            onClick={() => setMenuAbierto(false)}
            className="py-3 text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
          >
            Inicio
          </Link>

          <Link
            href="/#guias"
            onClick={() => setMenuAbierto(false)}
            className="py-3 text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
          >
            Guías
          </Link>

          <Link
            href="/#sobre-aurora"
            onClick={() => setMenuAbierto(false)}
            className="py-3 text-sm text-[#aaa69d] transition-colors hover:text-[#f0ece4]"
          >
            Sobre Aurora
          </Link>
        </nav>
      )}
    </header>
  );
}
