import { useEffect, useState } from "react";

/**
 * Scroll-spy: devuelve el id de la sección que está bajo la barra de navegación.
 * Al elegir una sección desde un enlace, esa queda activa hasta que la persona vuelve
 * a desplazarse: en pantallas altas, varias secciones cortas entran juntas al final.
 */
export function useActiveSection<T extends string>(ids: readonly T[], fallback: T): T {
  const [active, setActive] = useState<T>(fallback);

  useEffect(() => {
    let frame = 0;
    let pinned: T | null = null;

    const update = () => {
      frame = 0;
      const offset = 96;
      let current = fallback;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const last = ids[ids.length - 1];
      if (atBottom && window.scrollY > 0 && last) current = last;
      setActive(pinned ?? current);
    };

    const onLinkClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      const id = link?.getAttribute("href")?.slice(1);
      const match = ids.find((candidate) => candidate === id);
      if (match) {
        pinned = match;
        setActive(match);
      }
    };


    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const unpin = () => {
      if (pinned === null) return;
      pinned = null;
      onScroll();
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onLinkClick);
    window.addEventListener("wheel", unpin, { passive: true });
    window.addEventListener("touchmove", unpin, { passive: true });
    window.addEventListener("keydown", unpin);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onLinkClick);
      window.removeEventListener("wheel", unpin);
      window.removeEventListener("touchmove", unpin);
      window.removeEventListener("keydown", unpin);
    };
  }, [ids, fallback]);

  return active;
}
