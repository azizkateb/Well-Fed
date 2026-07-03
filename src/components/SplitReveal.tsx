"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, useGSAP);

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
};

export default function SplitReveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  stagger = 0.08,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const run = () => {
        const split = SplitText.create(el, { type: "words", wordsClass: "word" });
        gsap.set(el, { opacity: 1 });
        gsap.from(split.words, {
          yPercent: 120,
          opacity: 0,
          stagger,
          delay,
          duration: 0.8,
          ease: "back.out(1.7)",
        });
      };

      if (document.fonts?.ready) {
        document.fonts.ready.then(run);
      } else {
        run();
      }
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`opacity-0 ${className}`}>
      {children}
    </Tag>
  );
}