type HeroProps = {
  titulo: string;
  subtitulo: string;
};

export default function Hero({ titulo, subtitulo }: HeroProps) {
  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#11110f] bg-cover bg-center px-6 text-center"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(17, 17, 15, 0.45),
            rgba(17, 17, 15, 0.85)
          ),
          url('/images/montanas2.jpg')
        `,
      }}
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-[#d0cbc1] md:text-lg">
          {subtitulo}
        </p>

        <h1 className="max-w-4xl text-5xl font-light leading-[1.15] tracking-tight text-[#f0ece4] md:text-7xl">
          {titulo}
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#d0cbc1] md:text-lg">
          Encuentra claridad, desarrolla disciplina y descubre herramientas para
          transformar tu vida.
        </p>

        <a
          href="#guias"
          className="mt-10 inline-block bg-[#c5b89d] px-9 py-4 text-sm tracking-widest text-[#11110f] transition-all duration-300 hover:bg-[#e0d5bd]"
        >
          EXPLORAR GUÍAS
        </a>
      </div>
    </section>
  );
}
