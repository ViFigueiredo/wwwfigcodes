import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ORIGIN = "https://www.figcodes.tech";

/** Mantém <link rel="canonical"> e og:url alinhados à rota atual (SPA). */
const Canonical = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const href = `${ORIGIN}${path}`;

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = href;

    document.head
      .querySelector<HTMLMetaElement>('meta[property="og:url"]')
      ?.setAttribute("content", href);
  }, [pathname]);

  return null;
};

export default Canonical;
