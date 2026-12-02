import Link from "next/link";
import type { DatosCapitulo } from "@/types/guia";

type CapitulosProps = {
  capitulos: Omit<DatosCapitulo, "contenido">[];
  guiaSlug: string;
};

export default function Capitulos({ capitulos, guiaSlug }: CapitulosProps) {
  return (
    <section className="mt-12">
      <div className="mb-7">
        <h2 className="text-2xl font-light tracking-wide">
          Contenido de la guía
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#a69b80]">
          Cada capítulo representa un paso en tu proceso de aprendizaje. Avanza
          a tu propio ritmo.
        </p>
      </div>

      <ol className="space-y-3">
        {capitulos.map((capitulo, index) => (
          <li key={capitulo.id}>
            <Link
              href={`/guias/${guiaSlug}/${capitulo.slug}`}
              className="group flex items-center justify-between gap-4 rounded-lg border border-[#3b382f] bg-[#171713] p-6 transition-colors hover:border-[#a69b80]"
            >
              <div className="flex items-center gap-5">
                <span className="text-sm text-[#a69b80]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-lg font-light text-[#e8e3d8] transition-colors group-hover:text-[#c5b89d]">
                    {capitulo.titulo}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#a69b80]">
                    {capitulo.descripcion}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-[#a69b80] transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
