"use client";

import { useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Props = { src: string; alt: string; className?: string; style?: CSSProperties };

export default function ImageReveal({ src, alt, className = "", style }: Props) {
  const ref = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.fromTo(
        el,
        {
          scale: 1.12,
          opacity: 0,
          clipPath: "inset(0% 0% 0% 100%)",
        },
        {
          scale: 1,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 2.8,
          ease: "power3.out",
          delay: 0.15,
        }
      );
    },
    { scope: ref }
  );

  return <img ref={ref} src={src} alt={alt} className={className} style={style} />;
}