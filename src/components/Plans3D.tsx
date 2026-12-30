"use client";

import { useCallback, useRef, useState } from "react";
import { Container, Eyebrow, GoldButton } from "./ui";
import Reveal from "./Reveal";

const FRAME_COUNT = 24;
const PX_PER_FRAME = 10;

const frameSrc = (i: number) =>
  `/plans-3d/rotate/frame-${String(i).padStart(2, "0")}.webp`;

const HOTSPOTS = [
  { id: "sejour", label: "Séjour-cuisine", surface: "36,16 m²", x: 45, y: 44 },
  { id: "entree", label: "Entrée", surface: "7,27 m²", x: 55, y: 45 },
  { id: "salle-eau", label: "Salle d'eau", surface: "9,66 m²", x: 64, y: 37 },
];

export default function Plans3D() {
  const [frame, setFrame] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const dragState = useRef<{ startX: number; startFrame: number; moved: number } | null>(null);

  const onPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragState.current = { startX: e.clientX, startFrame: frame, moved: 0 };
  }, [frame]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag) return;
    const deltaX = e.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(deltaX));
    const deltaFrames = Math.round(deltaX / PX_PER_FRAME);
    const next = ((drag.startFrame + deltaFrames) % FRAME_COUNT + FRAME_COUNT) % FRAME_COUNT;
    setFrame(next);
  }, []);

  const onPointerUp = useCallback(() => {
    const drag = dragState.current;
    dragState.current = null;
    if (drag && drag.moved > 6) {
      setActiveHotspot(null);
    }
  }, []);

  const atHome = frame === 0;

  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div
            className="relative select-none lg:col-start-6 lg:col-span-7 lg:row-start-1"
            style={{ touchAction: "pan-y" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            <Reveal className="relative aspect-[1400/675] cursor-grab active:cursor-grabbing">
              {Array.from({ length: FRAME_COUNT }).map((_, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={frameSrc(i)}
                  alt={i === 0 ? "Modélisation 3D du projet RIO & CO. — faites glisser pour pivoter" : ""}
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={{ opacity: frame === i ? 1 : 0 }}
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
                    opacity: atHome ? 1 : 0,
                    pointerEvents: atHome ? "auto" : "none",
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
            </Reveal>

            <p className="mt-3 text-center text-xs uppercase tracking-[0.14em] text-ivory/40">
              Glissez pour faire pivoter — cliquez sur un repère pour voir la pièce
            </p>
          </div>

          <Reveal className="relative z-10 lg:col-start-1 lg:col-span-6 lg:row-start-1">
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
