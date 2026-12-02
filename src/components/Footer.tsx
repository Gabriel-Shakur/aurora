import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#3b382f] bg-[#11110f] px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.3em] text-[#e8e3d8]"
        >
          Aurora
        </Link>

        <p className="max-w-md text-sm leading-7 text-[#aaa69d]">
          Un camino de reflexión, disciplina y crecimiento personal.
        </p>

        <nav className="flex flex-wrap justify-center gap-8">
          <Link
            href="/"
            className="text-sm text-[#a69b80] transition-colors hover:text-[#f0ece4]"
          >
            Inicio
          </Link>

          <Link
            href="/#guias"
            className="text-sm text-[#a69b80] transition-colors hover:text-[#f0ece4]"
          >
            Guías
          </Link>

          <Link
            href="/#sobre-aurora"
            className="text-sm text-[#a69b80] transition-colors hover:text-[#f0ece4]"
          >
            Sobre Aurora
          </Link>
        </nav>

        <p className="text-sm italic text-[#c5b89d]">
          Cada gran transformación comienza con un pequeño paso.
        </p>

        <div className="mt-2 w-full border-t border-[#3b382f] pt-6">
          <p className="text-xs text-[#77736b]">
            © 2026 Aurora. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
