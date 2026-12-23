import { NextResponse } from "next/server";
import { isEmailConfigured, sendContactEmail } from "@/lib/email";

const MAX_FILES = 5;
const MAX_TOTAL_SIZE = 4 * 1024 * 1024; // 4 Mo, sous la limite des fonctions Vercel
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "application/pdf"];

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const projectType = String(formData.get("projectType") || "").trim();
  const consent = formData.get("consent");

  if (!name || !email || !message || !consent) {
    return NextResponse.json({ error: "Merci de compléter tous les champs requis." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
  }

  const files = formData
    .getAll("attachments")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length > MAX_FILES) {
    return NextResponse.json(
      { error: `Vous pouvez joindre ${MAX_FILES} fichiers maximum.` },
      { status: 400 }
    );
  }

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);
  if (totalSize > MAX_TOTAL_SIZE) {
    return NextResponse.json(
      { error: "Les pièces jointes dépassent 4 Mo au total, merci de réduire leur taille ou leur nombre." },
      { status: 400 }
    );
  }

  for (const file of files) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Formats acceptés : images (jpg, png, webp, heic) et PDF uniquement." },
        { status: 400 }
      );
    }
  }

  if (!isEmailConfigured()) {
    console.warn(
      `[contact] RESEND_API_KEY absente — message non envoyé. Demande de ${name} <${email}>: ${message}`
    );
    return NextResponse.json(
      {
        error:
          "L'envoi d'email n'est pas encore configuré sur ce site. Merci de contacter directement RIO & CO. par téléphone en attendant.",
      },
      { status: 503 }
    );
  }

  try {
    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      }))
    );

    await sendContactEmail({ name, email, phone, message, projectType, attachments });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Échec d'envoi", error);
    return NextResponse.json({ error: "L'envoi a échoué, merci de réessayer." }, { status: 500 });
  }
}
