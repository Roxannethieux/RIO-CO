"use client";

import { useState, type FormEvent } from "react";
import { serviceArea } from "@/lib/site-config";

type Result = {
  city: string;
  distanceKm: number;
  radiusKm: number;
  bearing: number;
  inZone: boolean;
};

type Status = "idle" | "loading" | "success" | "error";

const PROJECT_LABELS = {
  intervention: "Dépannage / petite intervention",
  renovation: "Rénovation / chantier complet",
} as const;

const VIEWBOX = 260;
const CENTER = VIEWBOX / 2;
const SCALE = 1.05; // px par km
const MAX_PLOT_KM = 150; // au-delà, le point est épinglé au bord avec la vraie distance affichée

function toXY(distanceKm: number, bearingDeg: number) {
  const clamped = Math.min(distanceKm, MAX_PLOT_KM);
  const rad = (bearingDeg * Math.PI) / 180;
  return {
    x: CENTER + Math.sin(rad) * clamped * SCALE,
    y: CENTER - Math.cos(rad) * clamped * SCALE,
  };
}

export default function ZoneChecker() {
  const [city, setCity] = useState("");
  const [projectType, setProjectType] = useState<keyof typeof PROJECT_LABELS>("intervention");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!city.trim()) return;

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/zone-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city: city.trim(), projectType }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Une erreur est survenue.");
      setResult(body);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  const dot = result ? toXY(result.distanceKm, result.bearing) : null;

  return (
    <div className="mt-10 rounded-sm border border-navy/10 bg-ivory p-6 sm:p-8">
      <h3 className="font-serif text-xl font-semibold text-navy">
        Vérifier si j&apos;interviens chez vous
      </h3>
      <p className="mt-2 text-sm text-navy-mist">
        Indiquez votre ville et le type de projet pour savoir immédiatement si elle se trouve dans
        ma zone d&apos;intervention.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_260px]">
        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy" htmlFor="zone-city">
                Votre ville
              </label>
              <input
                id="zone-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                placeholder="ex. Lannion, Dinan, Pontivy…"
                className="w-full rounded-sm border border-navy/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy" htmlFor="zone-project">
                Type de projet
              </label>
              <select
                id="zone-project"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value as keyof typeof PROJECT_LABELS)}
                className="w-full rounded-sm border border-navy/15 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-gold"
              >
                {Object.entries(PROJECT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-sm bg-navy px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-navy-light disabled:opacity-60 sm:w-auto"
            >
              {status === "loading" ? "Vérification…" : "Vérifier"}
            </button>
          </form>

          {status === "error" && (
            <p className="mt-4 rounded-sm border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {status === "success" && result && (
            <p
              className={`mt-4 rounded-sm border p-4 text-sm font-medium ${
                result.inZone
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-amber-200 bg-amber-50 text-amber-900"
              }`}
            >
              {result.inZone ? (
                <>
                  ✓ Oui, j&apos;interviens à {result.city} — à environ {result.distanceKm} km de
                  Quintin (zone {PROJECT_LABELS[projectType].toLowerCase()} : {result.radiusKm} km).
                </>
              ) : (
                <>
                  {result.city} se trouve à environ {result.distanceKm} km de Quintin, au-delà de
                  ma zone pour ce type de projet ({result.radiusKm} km). Appelez-moi pour en
                  discuter, une étude au cas par cas reste possible.
                </>
              )}
            </p>
          )}
        </div>

        <div className="mx-auto w-full max-w-[260px]">
          <svg viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} className="w-full" role="img" aria-hidden="true">
            <circle
              cx={CENTER}
              cy={CENTER}
              r={serviceArea.radiusKm.renovation * SCALE}
              fill="none"
              stroke="#1c2d4a"
              strokeOpacity={projectType === "renovation" ? 0.5 : 0.2}
              strokeWidth={projectType === "renovation" ? 2 : 1}
              strokeDasharray="4 4"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              r={serviceArea.radiusKm.intervention * SCALE}
              fill="none"
              stroke="#c5a059"
              strokeOpacity={projectType === "intervention" ? 0.7 : 0.3}
              strokeWidth={projectType === "intervention" ? 2 : 1}
              strokeDasharray="4 4"
            />

            {dot && (
              <line
                x1={CENTER}
                y1={CENTER}
                x2={dot.x}
                y2={dot.y}
                stroke={result?.inZone ? "#047857" : "#b45309"}
                strokeWidth={1.5}
                strokeDasharray="3 3"
              />
            )}

            <circle cx={CENTER} cy={CENTER} r={4} fill="#1c2d4a" />
            <text x={CENTER} y={CENTER + 16} textAnchor="middle" fontSize="9" fill="#1c2d4a">
              Quintin
            </text>

            {dot && (
              <circle cx={dot.x} cy={dot.y} r={5} fill={result?.inZone ? "#047857" : "#b45309"} />
            )}
          </svg>
          <div className="mt-2 flex justify-center gap-4 text-[11px] text-navy-mist">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-gold" /> 50 km
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-navy/50" /> 100 km
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
