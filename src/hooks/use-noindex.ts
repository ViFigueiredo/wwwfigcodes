import { useEffect } from "react";

/** Páginas privadas (painéis) não devem ser indexadas. */
export function useNoIndex(title: string) {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const previous = document.title;
    document.title = `${title} — Figcodes`;
    return () => {
      meta.remove();
      document.title = previous;
    };
  }, [title]);
}
