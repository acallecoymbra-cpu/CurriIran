import { Brand } from "@/components/Brand";
import { cv } from "@/data/cv";
import { sections } from "@/data/sections";

const commons = "https://commons.wikimedia.org/wiki/File:";

export const Footer = () => (
  <footer className="foot">
    <Brand />
    <nav aria-label="Pie de página">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`}>
          {label}
        </a>
      ))}
    </nav>
    <p>
      © {new Date().getFullYear()} {cv.firstName} {cv.lastName}.
      <br />
      Todos los derechos reservados.
    </p>
    <p className="cred">
      Fotos de Corocoro: <a href={`${commons}Corocoro_overview.jpg`}>pueblo</a>,{" "}
      <a href={`${commons}Mina_Corocoro_winding_tower.jpg`}>castillete</a> y{" "}
      <a href={`${commons}Material_Ropeway_Corocoro.jpg`}>andarivel</a>, de HighVoltage 5576 (
      <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>);{" "}
      <a href={`${commons}Copper-228457.jpg`}>cobre nativo</a>, de Robert M. Lavinsky (
      <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>). Adaptadas en tamaño y
      recorte, con tono ajustado; al cobre se le quitó el fondo blanco.
    </p>
  </footer>
);
