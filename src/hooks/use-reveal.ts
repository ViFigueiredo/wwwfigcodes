import { useEffect } from "react";

/**
 * Ativa a classe `is-in` nos elementos `.reveal` quando entram na viewport.
 * Uma única coreografia de entrada para a página inteira.
 *
 * O observer cobre o caso normal; a varredura em scroll/resize existe porque
 * nós montados depois do efeito (troca de aba, conteúdo condicional) e
 * navegadores que não emitem a entrada inicial deixavam seções invisíveis.
 */
export function useReveal(key?: string) {
  useEffect(() => {
    const visible = (node: HTMLElement) => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };

    const show = (node: HTMLElement) => node.classList.add("is-in");
    const sweep = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach((node) => {
        if (visible(node)) show(node);
      });
    };

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>(".reveal").forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observeAll = () =>
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)").forEach((node) => observer.observe(node));

    observeAll();
    sweep();

    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    let timer = 0;
    const onScroll = () => {
      if (timer) return;
      timer = window.setTimeout(() => {
        timer = 0;
        sweep();
      }, 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, [key]);
}
