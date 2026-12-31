import { NextResponse } from "next/server";
import {
  AddressNotFoundError,
  GoogleMapsServiceError,
  approximateBearing,
  geocode,
  haversineKm,
  isGoogleMapsConfigured,
} from "@/lib/googleMaps";
import { serviceArea } from "@/lib/site-config";

type ProjectKind = keyof typeof serviceArea.radiusKm;

function isProjectKind(value: unknown): value is ProjectKind {
  return value === "intervention" || value === "renovation";
}

export async function POST(request: Request) {
  if (!isGoogleMapsConfigured()) {
    return NextResponse.json(
      { error: "La vérification de zone n'est pas encore configurée sur ce site." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const { city, projectType } = (body ?? {}) as { city?: unknown; projectType?: unknown };

  if (typeof city !== "string" || !city.trim()) {
    return NextResponse.json({ error: "Merci d'indiquer une ville." }, { status: 400 });
  }
  if (!isProjectKind(projectType)) {
    return NextResponse.json({ error: "Type de projet invalide." }, { status: 400 });
  }

  try {
    const point = await geocode(city.trim());
    const distanceKm = haversineKm(serviceArea.center, point);
    const bearing = approximateBearing(serviceArea.center, point);
    const radiusKm = serviceArea.radiusKm[projectType];

    return NextResponse.json({
      ok: true,
      city: point.formattedAddress,
      distanceKm: Math.round(distanceKm),
      radiusKm,
      bearing: Math.round(bearing),
      inZone: distanceKm <= radiusKm,
    });
  } catch (error) {
    if (error instanceof AddressNotFoundError) {
      return NextResponse.json(
        { error: "Ville introuvable, merci de vérifier l'orthographe." },
        { status: 400 }
      );
    }
    console.error("[zone-check] Erreur", error);
    const message =
      error instanceof GoogleMapsServiceError
        ? "Service de localisation momentanément indisponible, merci de réessayer."
        : "Une erreur est survenue, merci de réessayer.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
