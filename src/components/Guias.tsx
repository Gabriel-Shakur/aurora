import { guias } from "@/data/guias";
import TarjetaGuia from "@/components/TarjetaGuia";

export default function Guias() {
  return (
    <section id="guias" className="bg-[#171713] px-6 py-20">
      <h2 className="mb-12 text-center text-3xl font-light tracking-wide">
        Explora nuestras guías
      </h2>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {guias.map((guia) => (
          <TarjetaGuia
            key={guia.slug}
            titulo={guia.titulo}
            descripcion={guia.descripcion}
            slug={guia.slug}
            imagen={guia.imagen}
            proximamente={guia.slug === "claridad-mental"}
          />
        ))}
      </div>
    </section>
  );
}
