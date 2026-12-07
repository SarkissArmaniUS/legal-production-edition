"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Hero entry animation: elements with data-hero appear sequentially. Initial state (opacity 0) is set by the .js CSS class, so no flickering. */
export function HeroMotion({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(ref.current!.querySelectorAll("[data-hero]"), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.14, delay: 0.1 });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
