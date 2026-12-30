import { NextResponse } from "next/server";
import { withDb, isDbConfigured } from "@/lib/db";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json({ requests: [] });
  }

  try {
    const requests = await withDb(async (db) => {
      const result = await db.query(
        `SELECT id, name, email, phone, project_type, message, attachments_count, email_sent, created_at
         FROM contact_requests
         ORDER BY created_at DESC
         LIMIT 300`
      );
      return result.rows;
    });
    return NextResponse.json({ requests });
  } catch (error) {
    console.error("[admin/contact-requests] Erreur", error);
    return NextResponse.json({ error: "Impossible de charger les demandes." }, { status: 500 });
  }
}
