'use client'

import Image from "next/image";
import { useState } from "react";

function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <section className="hero" id="inicio">
      <Image
        src="/quttadev_logo2.png"
        alt="Logo de Quttadev"
        width={200}
        height={80}
        className="hero-logo"
        priority
      />
      <h1>Desarrollo Web Profesional</h1>
      <p>Diseño y desarrollo sitios web modernos, rápidos y funcionales para potenciar tu presencia digital.</p>
      <button onClick={() => handleScroll("servicios")}>Ver servicios</button>
    </section>
  );
}

export default Hero;