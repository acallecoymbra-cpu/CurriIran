import { cv } from "@/data/cv";

const commons = "https://commons.wikimedia.org/wiki/File:";

export const Footer = () => (
  <footer className="site-footer">
    <p>
      © {new Date().getFullYear()} {cv.firstName} {cv.lastName}
    </p>
    <a href="#inicio">Volver arriba</a>
    <p className="credits">
      Fotos de Corocoro: <a href={`${commons}Corocoro_overview.jpg`}>pueblo</a>,{" "}
      <a href={`${commons}Mina_Corocoro_winding_tower.jpg`}>castillete</a> y{" "}
      <a href={`${commons}Material_Ropeway_Corocoro.jpg`}>andarivel</a>, de HighVoltage 5576 (
      <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>);{" "}
      <a href={`${commons}Copper-228457.jpg`}>cobre nativo</a>, de Robert M. Lavinsky (
      <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es">CC BY-SA 3.0</a>). Adaptadas en tamaño y
      recorte; al cobre se le quitó el fondo blanco.
    </p>
  </footer>
);
