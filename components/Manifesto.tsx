"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const PARAGRAPHS = [
  "Podría haberte enviado un currículum tradicional.",
  "Pero entonces no estaría demostrando mi mayor habilidad: la creatividad.",
  "El posicionamiento que te permitió encontrarme, las animaciones, los experimentos, los correos automatizados, los datos y la inteligencia artificial que encontrarás aquí forman parte de mi experiencia profesional.",
  "No son solamente una descripción de mis habilidades.",
  "Son mis habilidades en funcionamiento.",
  "Si tu empresa comparte esta manera de pensar, probablemente tengamos mucho que construir juntos.",
];

/** Manifiesto: las palabras se encienden a medida que avanza el scroll. */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const words = PARAGRAPHS.flatMap((p, pi) => p.split(" ").map((w, wi) => ({ w, pi, last: wi === p.split(" ").length - 1 })));
  const total = words.length;

  return (
    <div ref={ref} className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.03em]">
      {PARAGRAPHS.map((p, pi) => (
        <p key={pi} className={`mb-[0.6em] ${pi === 4 ? "text-lime" : ""}`}>
          {words.map((x, i) =>
            x.pi !== pi ? null : reduce ? (
              <span key={i}>{x.w}{x.last ? "" : " "}</span>
            ) : (
              <Word key={i} progress={scrollYProgress} range={[i / total, (i + 1) / total]} accent={pi === 4}>
                {x.w}{x.last ? "" : " "}
              </Word>
            ),
          )}
        </p>
      ))}
      <p className="mt-16 font-display text-[clamp(3rem,9vw,9rem)] leading-none text-paper">¿Hacemos match?</p>
    </div>
  );
}

function Word({ children, progress, range, accent }: { children: React.ReactNode; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span data-reveal style={{ opacity }} className={accent ? "text-lime" : ""}>
      {children}
    </motion.span>
  );
}
