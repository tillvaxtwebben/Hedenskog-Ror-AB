import { useEffect } from "react";

export function useReveal(key?: unknown) {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    window.scrollTo({ top: 0, behavior: "auto" });

    const visibleClass = "is-visible";
    const revealElement = (el: HTMLElement) => el.classList.add(visibleClass);

    const revealVisibleElements = () => {
      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll<HTMLElement>(`.reveal:not(.${visibleClass})`).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportH * 0.96 || rect.bottom < 0) {
          revealElement(el);
        }
      });
    };

    const io =
      typeof IntersectionObserver === "undefined"
        ? undefined
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  revealElement(entry.target as HTMLElement);
                  io?.unobserve(entry.target);
                }
              }
            },
            { threshold: 0.01, rootMargin: "0px 0px -24px 0px" },
          );

    const watchElements = () => {
      document.querySelectorAll<HTMLElement>(`.reveal:not(.${visibleClass})`).forEach((el) => {
        io?.observe(el);
      });
      revealVisibleElements();
    };

    const mutationObserver = new MutationObserver(() => requestAnimationFrame(watchElements));
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const raf = requestAnimationFrame(watchElements);
    const routeScan = window.setInterval(watchElements, 50);
    const stopRouteScan = window.setTimeout(() => window.clearInterval(routeScan), 1000);
    const fallback = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(`.reveal:not(.${visibleClass})`).forEach(revealElement);
    }, 1200);

    window.addEventListener("scroll", revealVisibleElements, { passive: true });
    window.addEventListener("resize", revealVisibleElements);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(routeScan);
      window.clearTimeout(stopRouteScan);
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", revealVisibleElements);
      window.removeEventListener("resize", revealVisibleElements);
      mutationObserver.disconnect();
      io?.disconnect();
    };
  }, [key]);
}
