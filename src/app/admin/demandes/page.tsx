import Link from "next/link";
import { isDbConfigured } from "@/lib/db";
import ContactRequestsList from "@/components/admin/ContactRequestsList";
import LogoutButton from "@/components/admin/LogoutButton";
import Logo from "@/components/Logo";

export const dynamic = "force-dynamic";

export default function AdminContactRequestsPage() {
  const configured = isDbConfigured();

  return (
    <div className="min-h-screen bg-ivory-dim">
      <header className="flex items-center justify-between border-b border-navy/10 bg-navy px-6 py-5 sm:px-10">
        <Logo variant="light" />
        <LogoutButton />
      </header>

      <div className="container-xl py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-serif text-3xl text-navy">Demandes de contact</h1>
          <nav className="flex gap-5 text-sm font-semibold uppercase tracking-wide">
            <Link href="/admin" className="text-gold-dark hover:text-gold">
              Réalisations
            </Link>
            <Link href="/admin/rendez-vous" className="text-gold-dark hover:text-gold">
              Rendez-vous
            </Link>
          </nav>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-navy-mist">
          Chaque soumission du formulaire de contact est enregistrée ici, qu&apos;elle ait pu être
          envoyée par email ou non — aucune demande n&apos;est perdue en cas de panne d&apos;un des
          deux canaux.
        </p>

        {!configured ? (
          <div className="mt-8 rounded-sm border border-amber-300 bg-amber-50 px-6 py-5 text-sm text-amber-900">
            <strong>Journal des demandes non configuré.</strong> Ajoutez la variable
            d&apos;environnement <code>POSTGRES_URL</code> (voir le <code>README.md</code>) pour
            activer l&apos;enregistrement des demandes de contact.
          </div>
        ) : (
          <div className="mt-10">
            <ContactRequestsList />
          </div>
        )}
      </div>
    </div>
  );
}
