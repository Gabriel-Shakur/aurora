import Image from "next/image";
import Link from "next/link";

type TarjetaGuiaProps = {
  titulo: string;
  descripcion: string;
  slug: string;
  imagen: string;
  proximamente?: boolean;
};

export default function TarjetaGuia({
  titulo,
  descripcion,
  slug,
  imagen,
  proximamente = false,
}: TarjetaGuiaProps) {
  return (
    <article className="group overflow-hidden border border-[#34342d] bg-[#11110f] transition-colors duration-300 hover:border-[#a69b80]">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={imagen}
          alt={titulo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-light tracking-wide text-[#f0ece4]">
          {titulo}
        </h3>

        <p className="mt-3 leading-7 text-[#aaa69d]">{descripcion}</p>

        {proximamente ? (
          <span className="mt-6 inline-block text-sm tracking-wide text-[#a69b80]">
            Próximamente
          </span>
        ) : (
          <Link
            href={`/guias/${slug}`}
            className="mt-6 inline-block text-sm tracking-wide text-[#c5b89d] transition-colors hover:text-[#f0ece4]"
          >
            Explorar guía →
          </Link>
        )}
      </div>
    </article>
  );
}
