"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Counter: the HTML immediately has the final value ("500+"), counts from 0 when it appears on the screen. */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const m = /^(\d+)(.*)$/.exec(value);
    if (!m) return;
    const [end, suffix] = [Number(m[1]), m[2]];
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const o = { n: 0 };
      ref.current!.textContent = `0${suffix}`;
      gsap.to(o, {
        n: end, duration: 1.8, delay, ease: "power2.out",
        onUpdate: () => { ref.current!.textContent = `${Math.round(o.n)}${suffix}`; },
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    });
  }, { scope: ref, dependencies: [value, delay] });
  return <span ref={ref}>{value}</span>;
}
