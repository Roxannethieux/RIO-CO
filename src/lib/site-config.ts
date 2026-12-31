// Configuration centrale du site — à ajuster avec les informations réelles
// de l'entreprise avant mise en ligne définitive chez le client.

export const serviceArea = {
  // Centre de la zone d'intervention et rayons associés, en km à vol d'oiseau.
  center: { label: "Quintin", lat: 48.4037, lng: -2.9112 },
  radiusKm: {
    intervention: 50, // dépannage, petite intervention
    renovation: 100, // rénovation, chantier complet
  },
} as const;

export const bookingConfig = {
  // Adresse de départ / retour de la journée (atelier, domicile professionnel...).
  // Indispensable pour calculer le premier et le dernier trajet de la journée.
  baseAddress: "[ADRESSE DE DÉPART À COMPLÉTER — ex. atelier ou domicile professionnel]",
  workingDays: [1, 2, 3, 4, 5] as number[], // 0 = dimanche … 6 = samedi
  workingHours: { start: "08:00", end: "18:00" },
  appointmentDurationMinutes: 60,
  slotGranularityMinutes: 30,
  minLeadHours: 24,
  maxAdvanceDays: 45,
} as const;

export const siteConfig = {
  name: "RIO & CO.",
  legalName: "Rio & Co.",
  tagline: "Rénovation tout corps d'état & plomberie",
  founder: "Maxime Rio",
  founderRole: "Fondateur & artisan",
  baseUrl: "https://rio-and-co.fr",
  phone: "06 20 43 79 16",
  phoneHref: "tel:+33620437916",
  email: "contact@rio-and-co.fr",
  address: {
    street: "25 Rue Louis Jouvet, 22000 Saint-Brieuc",
    zone:
      "Quintin et ses environs, jusqu'à 50 km pour un dépannage ou une petite intervention, et 100 km pour une rénovation ou un chantier complet",
  },
  social: {
    instagram: "",
    facebook: "",
  },
  legal: {
    status: "Société par actions simplifiée à associé unique (SASU)",
    siret: "132 635 269 00013",
    rcs: "Saint-Brieuc",
    capital: "300 €",
    apeCode: "43.22A (Travaux de plomberie et installation d'équipements thermiques et de climatisation)",
    insurance: {
      name: "[ASSUREUR DÉCENNALE À COMPLÉTER]",
      policyNumber: "[N° POLICE À COMPLÉTER]",
      coverage: "[ZONE DE COUVERTURE GÉOGRAPHIQUE À COMPLÉTER]",
    },
    mediator: {
      name: "[MÉDIATEUR DE LA CONSOMMATION À COMPLÉTER]",
      url: "",
    },
    host: {
      name: "Vercel Inc.",
      address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
      url: "https://vercel.com",
    },
    publicationDirector: "Maxime Rio",
  },
} as const;

// Libellés courts pour la navigation (header/footer) — volontairement plus
// concis que les titres de page complets (H1, <title>), pour rester lisibles
// sur une seule ligne dans la barre de navigation.
export const navLinks = [
  { href: "/", label: "Votre projet" },
  { href: "/specialites", label: "Spécialités" },
  { href: "/realisations", label: "Mon travail" },
  { href: "/contact", label: "Rendez-vous" },
] as const;

export const specialties = [
  {
    slug: "plombier",
    title: "Plomberie",
    highlight: true,
    description:
      "Installation et rénovation complète de vos réseaux d'eau et sanitaires, de la conception à la finition — ma spécialité historique.",
    items: [
      "Rénovation de réseaux d'eau",
      "Installation sanitaire complète",
      "Rénovation salle de bain",
      "Chauffe-eau & production d'eau chaude",
    ],
  },
  {
    slug: "renovation-complete",
    title: "Rénovation complète",
    highlight: false,
    description:
      "Un seul interlocuteur pour l'ensemble de votre chantier, du gros œuvre aux finitions, coordonné de bout en bout.",
    items: ["Cuisine", "Salle de bain", "Extension & combles", "Rénovation énergétique"],
  },
  {
    slug: "second-oeuvre",
    title: "Second œuvre",
    highlight: false,
    description:
      "Cloisons, menuiserie, peinture : toutes les compétences pour finaliser votre projet avec exigence.",
    items: ["Placo & cloisons", "Menuiserie", "Peinture & revêtements", "Finitions"],
  },
  {
    slug: "carrelage-sols",
    title: "Sols & carrelage",
    highlight: false,
    description:
      "Pose de carrelage, parquet et revêtements de sol, avec un soin particulier apporté aux finitions.",
    items: ["Carrelage", "Parquet", "Chape & ragréage", "Faïence"],
  },
] as const;

export const realisationCategories = [
  { value: "plomberie", label: "Plomberie" },
  { value: "cuisine", label: "Cuisine" },
  { value: "salle-de-bain", label: "Salle de bain" },
  { value: "chambre", label: "Chambre" },
  { value: "salon-sejour", label: "Salon / Séjour" },
  { value: "renovation-complete", label: "Rénovation complète" },
  { value: "exterieur", label: "Extérieur" },
  { value: "autre", label: "Autre" },
] as const;

export type RealisationCategory = (typeof realisationCategories)[number]["value"];
