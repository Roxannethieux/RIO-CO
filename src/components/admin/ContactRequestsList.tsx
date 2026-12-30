"use client";

import { useEffect, useState } from "react";

type ContactRequest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  project_type: string;
  message: string;
  attachments_count: number;
  email_sent: boolean;
  created_at: string;
};

function formatDateTimeFr(iso: string): string {
  return new Date(iso).toLocaleString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ContactRequestsList() {
  const [requests, setRequests] = useState<ContactRequest[] | null>(null);
  const [last30Days, setLast30Days] = useState(0);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/contact-requests");
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Échec du chargement.");
      const received: ContactRequest[] = body.requests;
      setRequests(received);
      const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
      setLast30Days(received.filter((r) => new Date(r.created_at).getTime() > cutoff).length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec du chargement.");
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chargement initial des demandes
    load();
  }, []);

  async function remove(id: number) {
    if (!confirm("Supprimer définitivement cette demande ?")) return;
    try {
      const res = await fetch(`/api/admin/contact-requests/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Échec de la suppression.");
      }
      setRequests((prev) => prev?.filter((r) => r.id !== id) ?? null);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Échec de la suppression.");
    }
  }

  if (error) {
    return <p className="rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>;
  }

  if (!requests) {
    return <p className="text-sm text-navy-mist">Chargement…</p>;
  }

  if (requests.length === 0) {
    return (
      <p className="rounded-sm border border-dashed border-navy/20 bg-white px-6 py-10 text-center text-sm text-navy-mist">
        Aucune demande reçue pour le moment.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="rounded-sm border border-navy/10 bg-white px-5 py-4">
          <div className="text-2xl font-semibold text-navy">{requests.length}</div>
          <div className="text-xs uppercase tracking-wide text-navy-mist">Demandes au total</div>
        </div>
        <div className="rounded-sm border border-navy/10 bg-white px-5 py-4">
          <div className="text-2xl font-semibold text-navy">{last30Days}</div>
          <div className="text-xs uppercase tracking-wide text-navy-mist">Sur les 30 derniers jours</div>
        </div>
      </div>

      <div className="space-y-3">
        {requests.map((r) => (
          <div key={r.id} className="rounded-sm border border-navy/10 bg-white p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-semibold text-navy">
                  {r.name}
                  {r.project_type && <span className="font-normal text-navy-mist"> · {r.project_type}</span>}
                </div>
                <div className="mt-1 text-xs text-navy-mist">
                  {formatDateTimeFr(r.created_at)} · {r.phone || "téléphone non renseigné"} · {r.email}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                    r.email_sent
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {r.email_sent ? "Email envoyé" : "Email non envoyé"}
                </span>
                {r.attachments_count > 0 && (
                  <span className="text-xs text-navy-mist">
                    {r.attachments_count} pièce{r.attachments_count > 1 ? "s" : ""} jointe
                    {r.attachments_count > 1 ? "s" : ""}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setExpanded((cur) => (cur === r.id ? null : r.id))}
                  className="text-xs font-semibold uppercase tracking-wide text-gold-dark hover:text-gold"
                >
                  {expanded === r.id ? "Masquer" : "Voir le message"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(r.id)}
                  className="shrink-0 rounded-sm border border-red-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-red-600 hover:bg-red-50"
                >
                  Supprimer
                </button>
              </div>
            </div>
            {expanded === r.id && (
              <p className="mt-3 whitespace-pre-wrap rounded-sm bg-ivory-dim p-3 text-sm text-navy">
                {r.message}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
