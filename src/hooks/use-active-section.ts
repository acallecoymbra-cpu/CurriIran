import { useEffect, useState } from "react";

/** Última sección cuyo inicio ya pasó bajo la cabecera. */
export const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const list = key.split(",");
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // Experiencia y Formación comparten fila en pantallas anchas: gana la que se eligió en el menú.
      const chosen = window.location.hash.slice(1);
      let current = list[0];
      let currentTop = -Infinity;
      for (const id of list) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && (top > currentTop + 1 || id === chosen)) {
          current = id;
          currentTop = top;
        }
      }
      setActive(atEnd ? list[list.length - 1] : current);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [key]);

  return active;
};
