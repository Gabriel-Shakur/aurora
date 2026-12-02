import Link from "next/link";
import { notFound } from "next/navigation";
import { guias } from "@/data/guias";
import { listarCapitulos, leerCapitulo } from "@/data/leer-capitulo";
import VolverArriba from "@/components/VolverArriba";

type CapituloPageProps = {
  params: Promise<{
    slug: string;
    capitulo: string;
  }>;
};

export default async function CapituloPage({ params }: CapituloPageProps) {
  const { slug, capitulo } = await params;

  const guia = guias.find((item) => item.slug === slug);

  if (!guia) {
    notFound();
  }

  const capitulos = await listarCapitulos(slug);

  const indiceActual = capitulos.findIndex((item) => item.slug === capitulo);

  const capituloAnterior = capitulos[indiceActual - 1];
  const capituloSiguiente = capitulos[indiceActual + 1];

  let capituloActual;

  try {
    capituloActual = await leerCapitulo(slug, capitulo);
  } catch {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#11110f] px-6 py-20 text-[#e8e3d8]">
      <article
        className={`mx-auto max-w-3xl ${
          slug === "disciplina-personal" ? "lectura-disciplina" : ""
        }`}
      >
        <Link
          href={`/guias/${guia.slug}`}
          className="text-sm text-[#a69b80] hover:text-[#e8e3d8]"
        >
          ← Volver al índice de la guía
        </Link>

        <header id="inicio-capitulo" className="mt-16 scroll-mt-6">
          <p className="text-sm tracking-[0.25em] text-[#a69b80]">
            Aurora / {guia.titulo.toUpperCase()}
          </p>

          <h1 className="mt-6 text-4xl font-normal leading-tight md:text-5xl">
            {capituloActual.titulo}
          </h1>

          <p className="mt-5 text-[#a69b80]">{capituloActual.descripcion}</p>

          <p className="mt-8 border-l border-[#a69b80] pl-5 text-lg italic leading-9 text-[#c5b89d]">
            {capituloActual.frase}
          </p>
        </header>

        <div
          className="contenido-capitulo"
          dangerouslySetInnerHTML={{
            __html: capituloActual.contenido,
          }}
        />
        <nav className="mt-20 grid grid-cols-2 gap-6 border-t border-[#3b382f] pt-8">
          {capituloAnterior ? (
            <Link
              href={`/guias/${slug}/${capituloAnterior.slug}`}
              className="text-left"
            >
              <span className="text-sm text-[#a69b80]">
                ← Capítulo anterior
              </span>

              <p className="mt-2 text-[#e8e3d8] hover:text-[#c5b89d]">
                {capituloAnterior.titulo}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {capituloSiguiente ? (
            <Link
              href={`/guias/${slug}/${capituloSiguiente.slug}`}
              className="text-right"
            >
              <span className="text-sm text-[#a69b80]">
                Siguiente capítulo →
              </span>

              <p className="mt-2 text-[#e8e3d8] hover:text-[#c5b89d]">
                {capituloSiguiente.titulo}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
      <VolverArriba />
    </main>
  );
}
