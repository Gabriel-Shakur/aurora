import Image from "next/image";

export default function SobreKael() {
  return (
    <section id="sobre-aurora" className="bg-[#11110f] px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.4em] text-[#a69b80]">
            Nuestra filosofía
          </p>

          <h2 className="mb-8 text-3xl font-light leading-tight md:text-4xl">
            El verdadero cambio comienza desde dentro.
          </h2>

          <p className="text-base leading-8 text-[#aaa69d]">
            Aurora nace como un espacio dedicado al crecimiento personal, la
            reflexión y la disciplina. Creemos que cada persona tiene la
            capacidad de transformar su vida mediante pequeños pasos, decisiones
            conscientes y constancia.
          </p>

          <p className="mt-6 text-base leading-8 text-[#aaa69d]">
            Nuestras guías están creadas para ayudarte a reflexionar, enfrentar
            aquello que te detiene y convertir tus intenciones en acciones. No
            esperes a que el tiempo te recuerde todo lo que pudiste haber
            cambiado. Comienza hoy.
          </p>
        </div>

        <div className="relative h-[280px] overflow-hidden md:h-[400px]">
          <Image
            src="/images/kael.jpg"
            alt="Paisaje de montañas"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
