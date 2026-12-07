"use client";
import { useEffect } from "react";

/**
 * Navigation behavior:
 * 1) header compresses on scroll and expands only at the very top;
 * 2) after clicking a menu item, the section briefly "flashes" gold;
 * 3) the active menu item is highlighted on scroll (scrollspy);
 * 4) the mobile menu closes after selection.
 */
export function NavEffects() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header[data-scrolled]");
    const spacer = document.querySelector<HTMLElement>("[data-header-spacer]");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('header a[href^="#"]'));
    const setActive = (id: string) => links.forEach((l) => (l.dataset.active = String(l.getAttribute("href") === `#${id}`)));

    // --- header compression (hysteresis: compress after 8px, expand only at 0) ---
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!header) return;
        const y = window.scrollY;
        if (y > 8) header.dataset.scrolled = "true";
        else if (y <= 0) header.dataset.scrolled = "false";
      });
    };
    // spacer = height of the expanded header, measured only when it is not compressed
    const measure = () => {
      if (header && spacer && header.dataset.scrolled !== "true") spacer.style.height = `${header.offsetHeight}px`;
    };
    measure();
    onScroll();
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    // --- section flash after click ---
    const flash = (el: HTMLElement) => {
      el.classList.remove("flash-target");
      void el.offsetWidth; // trigger reflow
      el.classList.add("flash-target");
      window.setTimeout(() => el.classList.remove("flash-target"), 1600);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      document.querySelectorAll("header details[open]").forEach((d) => d.removeAttribute("open"));
      const id = a.getAttribute("href")!.slice(1);
      const target = id && id !== "top" ? document.getElementById(id) : null;
      if (id) setActive(id);
      if (target) window.setTimeout(() => flash(target), 450);
    };
    document.addEventListener("click", onClick);

    // --- scrollspy ---
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive((en.target as HTMLElement).id || "top")),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id], main > section:first-child").forEach((s) => io.observe(s));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      document.removeEventListener("click", onClick);
      io.disconnect();
    };
  }, []);
  return null;
}
