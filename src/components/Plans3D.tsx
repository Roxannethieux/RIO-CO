"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Container, Eyebrow, GoldButton } from "./ui";
import Reveal from "./Reveal";

const FRAME_COUNT = 24;
const ROTATE_SPAN = 18; // 3/4 turn (18 of 24 frames)

const frameSrc = (i: number) =>
  `/plans-3d/rotate/frame-${String(i).padStart(2, "0")}.webp`;

const HOTSPOTS = [
  { id: "sejour", label: "Séjour-cuisine", surface: "36,16 m²", x: 45, y: 44 },
  { id: "entree", label: "Entrée", surface: "7,27 m²", x: 55, y: 45 },
  { id: "salle-eau", label: "Salle d'eau", surface: "9,66 m²", x: 64, y: 37 },
];

function RotateFrame({
  index,
  frame,
  src,
  alt,
}: {
  index: number;
  frame: MotionValue<number>;
  src: string;
  alt: string;
}) {
  const opacity = useTransform(frame, (v) => (Math.round(v) === index ? 1 : 0));
  return (
    <motion.img
      src={src}
      alt={alt}
      draggable={false}
      className="pointer-events-none absolute inset-0 h-full w-full object-contain"
      style={{ opacity }}
    />
  );
}

export default function Plans3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.3"],
  });

  const modelOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const frame = useTransform(scrollYProgress, [0, 1], [ROTATE_SPAN, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setRevealed(v > 0.92);
  });

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="relative select-none lg:col-start-4 lg:col-span-9 lg:row-start-1">
            <motion.div
              className="relative aspect-[2000/965]"
              style={{ opacity: modelOpacity, scale, y }}
            >
              {Array.from({ length: FRAME_COUNT }).map((_, i) => (
                <RotateFrame
                  key={i}
                  index={i}
                  frame={frame}
                  src={frameSrc(i)}
                  alt={i === 0 ? "Modélisation 3D du projet RIO & CO." : ""}
                />
              ))}

              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  aria-label={`${h.label}, ${h.surface}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspot((cur) => (cur === h.id ? null : h.id));
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
                  style={{
                    left: `${h.x}%`,
                    top: `${h.y}%`,
                    opacity: revealed ? 1 : 0,
                    pointerEvents: revealed ? "auto" : "none",
                  }}
                >
                  <span className="block h-3 w-3 rounded-full border-2 border-gold bg-navy-deep/80 shadow-[0_0_0_4px_rgba(197,160,89,0.25)]" />
                  {activeHotspot === h.id && (
                    <span className="absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-gold/40 bg-navy-deep px-3 py-1.5 text-xs text-ivory shadow-xl">
                      <span className="font-semibold">{h.label}</span>
                      <span className="text-ivory/60"> — {h.surface}</span>
                    </span>
                  )}
                </button>
              ))}
            </motion.div>
          </div>

          <Reveal className="relative z-10 lg:col-start-1 lg:col-span-5 lg:row-start-1">
            <Eyebrow tone="gold">Conception sur-mesure</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              Vos plans et modèles 3D, construits avec vous
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ivory/75">
              Avant de poser le premier outil, RIO & CO. vous propose de visualiser votre projet
              en 2D et en 3D : agencement des pièces, circulation, cuisine, salle d&apos;eau,
              escalier. Chaque plan est construit ensemble, ajusté selon vos envies, jusqu&apos;à
              ce que le résultat vous corresponde parfaitement — avant tout engagement de travaux.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Plan 2D coté et modélisation 3D meublée de votre intérieur
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Modèle à explorer librement, pièce par pièce
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Ajustements en direct avec vous, avant le démarrage du chantier
              </li>
            </ul>
            <GoldButton href="/contact" className="mt-10">
              Discuter de mon projet
            </GoldButton>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
