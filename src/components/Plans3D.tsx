import Image from "next/image";
import { Container, Eyebrow, GoldButton } from "./ui";
import Reveal from "./Reveal";

export default function Plans3D() {
  return (
    <section className="bg-navy py-20 sm:py-28">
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

          <Reveal delay={0.1}>
            <div className="grid gap-5 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-sm border border-ivory/10 shadow-xl sm:col-span-2">
                <Image
                  src="/plans-3d/sejour-soir.jpg"
                  alt="Modélisation 3D d'un séjour-cuisine, ambiance lumière du soir"
                  width={1800}
                  height={1043}
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 700px, 100vw"
                />
              </figure>
              <figure className="overflow-hidden rounded-sm border border-ivory/10 shadow-xl sm:col-span-2">
                <Image
                  src="/plans-3d/sejour-jour.jpg"
                  alt="Modélisation 3D du même séjour-cuisine, en lumière de jour"
                  width={1800}
                  height={1009}
                  className="h-full w-full object-cover"
                  sizes="(min-width: 1024px) 700px, 100vw"
                />
              </figure>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.14em] text-ivory/50">
              Exemple de projet modélisé avec RIO & CO. — jour et soir
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
