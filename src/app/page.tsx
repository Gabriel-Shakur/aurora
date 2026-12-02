import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Guias from "@/components/Guias";
import SobreKael from "@/components/SobreKael";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#11110f] text-[#e8e3d8]">
      <Header />

      <Hero
        titulo="Hoy puede ser el comienzo de una vida diferente."
        subtitulo="UN NUEVO COMIENZO"
      />
      <Guias />
      <SobreKael />
      <Footer />
    </main>
  );
}
