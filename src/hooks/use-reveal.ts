import { useEffect } from "react";

/** Añade .in a cada [data-fx] la primera vez que entra en pantalla. */
export const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // También los que quedaron arriba, por ejemplo al llegar con un enlace a una sección.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-fx]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};
