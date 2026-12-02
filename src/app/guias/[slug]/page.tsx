import Link from "next/link";
import { notFound } from "next/navigation";
import { guias } from "@/data/guias";
import { listarCapitulos } from "@/data/leer-capitulo";
import Image from "next/image";
import Capitulos from "@/components/Capitulos";

type GuiaPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function GuiaPage({ params }: GuiaPageProps) {
  const { slug } = await params;

  const guia = guias.find((item) => item.slug === slug);

  if (!guia) {
    notFound();
  }

  const capitulos = await listarCapitulos(slug);

  return (
    <main className="min-h-screen bg-[#11110f] px-6 py-20 text-[#e8e3d8]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#a69b80] hover:text-[#e8e3d8]">
          ← Volver al inicio
        </Link>

        <div className="relative mt-10 h-96 overflow-hidden">
          <Image
            src={guia.imagen}
            alt={guia.titulo}
            fill
            priority
            className="object-cover"
          />
        </div>

        <h1 className="mt-10 text-4xl font-normal leading-tight tracking-wide text-[#f0ece4] md:text-5xl">
          {guia.titulo}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-[#a69b80] md:text-lg">
          {guia.descripcion}
        </p>

        <div className="mt-12 border-t border-[#3b382f] pt-10">
          <p className="max-w-2xl text-base leading-9 text-[#c5c0b5]">
            {guia.introduccion}
          </p>
        </div>

        <Capitulos capitulos={capitulos} guiaSlug={guia.slug} />
      </div>
    </main>
  );
}
