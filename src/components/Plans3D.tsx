"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container, Eyebrow, GoldButton } from "./ui";
import Reveal from "./Reveal";

export default function Plans3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.3"],
  });

  // Le rendu "arrive" à l'écran : légère bascule 3D, profondeur et crossfade
  // jour → soir piloté entièrement par la position de scroll.
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.01, 1.04]);
  const rotate = useTransform(scrollYProgress, [0, 1], [4, -1.5]);
  const y = useTransform(scrollYProgress, [0, 1], [48, -24]);
  const dayOpacity = useTransform(scrollYProgress, [0, 0.4, 0.6], [1, 1, 0]);
  const duskOpacity = useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 1, 1]);
  const dayLabel = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 1, 0]);
  const duskLabel = useTransform(scrollYProgress, [0.5, 0.65, 1], [0, 1, 1]);

  return (
    <section ref={sectionRef} className="bg-navy py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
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
                Simulation de la lumière naturelle selon l&apos;heure et la saison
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

          <div className="relative">
            <motion.div
              style={{ scale, rotate, y }}
              className="relative aspect-[16/10] overflow-hidden rounded-sm border border-ivory/10 shadow-2xl will-change-transform"
            >
              <motion.div style={{ opacity: dayOpacity }} className="absolute inset-0">
                <Image
                  src="/plans-3d/sejour-jour.jpg"
                  alt="Modélisation 3D du séjour-cuisine, en lumière de jour"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 700px, 100vw"
                  priority
                />
              </motion.div>
              <motion.div style={{ opacity: duskOpacity }} className="absolute inset-0">
                <Image
                  src="/plans-3d/sejour-soir.jpg"
                  alt="Même modélisation 3D, simulation de la lumière du soir"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 700px, 100vw"
                />
              </motion.div>
            </motion.div>

            <motion.span
              style={{ opacity: dayLabel }}
              className="absolute left-5 top-5 rounded-full border border-ivory/30 bg-navy-deep/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm"
            >
              Simulation — midi
            </motion.span>
            <motion.span
              style={{ opacity: duskLabel }}
              className="absolute left-5 top-5 rounded-full border border-gold/50 bg-navy-deep/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm"
            >
              Simulation — coucher de soleil
            </motion.span>

            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-ivory/50">
              Exemple de projet modélisé avec RIO & CO. — faites défiler pour voir la lumière
              évoluer
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
