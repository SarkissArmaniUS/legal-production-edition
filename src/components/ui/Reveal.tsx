"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll animation for a group of elements. Content is in HTML immediately (SEO/LCP), animation starts after hydration.
 * data-reveal            — appearance from below in turn (data-x="-50" — from the side)
 * data-line              — line "drawn" from left to right
 * data-pop               — marker appears with a spring
 * data-zoom              — slow zoom-in (for photos)
 */
export function Reveal({ children, className = "", as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const root = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: root, start: "top 85%", once: true };
      // Call gsap only if elements exist: otherwise "GSAP target not found" in console
      const from = (sel: string, vars: gsap.TweenVars) => {
        const els = root.querySelectorAll<HTMLElement>(sel);
        if (els.length) gsap.from(els, { ...vars, scrollTrigger });
      };
      from("[data-reveal]", {
        opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12,
        x: (_i, el: HTMLElement) => Number(el.dataset.x ?? 0),
        y: (_i, el: HTMLElement) => (el.dataset.x ? 0 : 28),
      });
      from("[data-line]", { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power2.out", stagger: 0.25 });
      from("[data-pop]", { scale: 0, duration: 0.6, ease: "back.out(3)", stagger: 0.25 });
      from("[data-logo]", { opacity: 0, scale: 0.7, filter: "blur(14px)", duration: 1.6, delay: 0.7, ease: "power3.out" });
      from("[data-logo] path", { scaleY: 0, transformOrigin: "50% 100%", duration: 1, ease: "power3.out", stagger: 0.18, delay: 0.8 });
      from("[data-zoom]", { scale: 1.3, duration: 1.8, ease: "power3.out" });
    });
  }, { scope: ref });
  const T = Tag as "div";
  return <T ref={ref} className={className}>{children}</T>;
}
