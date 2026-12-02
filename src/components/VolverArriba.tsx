"use client";

import { useEffect, useState } from "react";

export default function VolverArriba() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const controlarDesplazamiento = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", controlarDesplazamiento);

    return () => {
      window.removeEventListener("scroll", controlarDesplazamiento);
    };
  }, []);

  const volverAlInicio = () => {
    document.getElementById("inicio-capitulo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!visible) {
    return null;
  }

  return (
    <button
      onClick={volverAlInicio}
      aria-label="Volver al inicio del capítulo"
      className="fixed bottom-6 right-6 z-50 rounded-full border border-[#a69b80] bg-[#171713] px-5 py-3 text-sm text-[#e8e3d8] shadow-lg transition-colors duration-300 hover:bg-[#a69b80] hover:text-[#11110f]"
    >
      ↑ Volver al inicio
    </button>
  );
}
