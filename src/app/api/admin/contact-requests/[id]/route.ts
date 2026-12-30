import { NextResponse } from "next/server";
import { withDb } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  try {
    await withDb((db) => db.query(`DELETE FROM contact_requests WHERE id = $1`, [numericId]));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/contact-requests] Échec suppression", error);
    return NextResponse.json({ error: "Échec de la suppression." }, { status: 500 });
  }
}
