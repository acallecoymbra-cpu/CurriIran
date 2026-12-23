import { useState } from "react";
import { cv } from "@/data/cv";

const navItems = [
  { label: "Conocimientos", href: "#conocimientos" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Contacto", href: "#contacto" },
];

export const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a href="#inicio" className="site-name">
        {cv.firstName} {cv.lastName}
      </a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Cerrar" : "Menú"}
      </button>
      <nav id="menu" aria-label="Secciones" data-open={open}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
      {/* Andarivel: la vagoneta avanza por el cable según el scroll (solo CSS). */}
      <div className="ropeway" aria-hidden="true">
        <svg className="bucket" viewBox="0 0 34 30" width="34" height="30">
          <path d="M9 3.5h16M17 3.5c6 3 6 8 0 10.5M7 18c0-5.5 20-5.5 20 0" fill="none" />
          <circle cx="10" cy="3" r="2.2" />
          <circle cx="24" cy="3" r="2.2" />
          <path d="M5 18h24l-3 9H8z" />
        </svg>
      </div>
    </header>
  );
};
