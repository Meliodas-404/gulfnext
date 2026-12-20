/**
 * Leadership data. Add, remove or reorder leaders here only; the cards, the home teaser,
 * the /about teaser and the Person JSON-LD all read from this list.
 *
 * Fields still to be supplied by GulfNext (per the Dec 17 brief): full names for the CEO and CTO,
 * Milon's full name and title, locations, photos (800px+ WebP, square or 4:5), 40 to 70 word bios
 * and personal LinkedIn URLs. Empty fields are simply not shown; no placeholder text is rendered.
 */
export type Leader = {
  id: string;
  name: string | null;        // null until supplied: the card then shows the role as its heading
  title: string | null;
  location: string | null;
  photo: string | null;       // e.g. "/img/leaders/jabed.webp"; null shows a neutral silhouette
  bio: string | null;         // 40 to 70 words
  linkedin: string | null;    // personal profile, not the company page
  /** Arabic name, title and location for /ar pages. */
  ar?: { name?: string; title?: string; location?: string; bio?: string };
};

export const leaders: Leader[] = [
  { id: "ceo", name: "Gourab Krishna Gupta", title: "Chief Executive Officer", location: null, photo: "/img/leaders/gourab-krishna-gupta-v2.webp", bio: null, linkedin: null, ar: { name: "غوراب كريشنا غوبتا", title: "الرئيس التنفيذي" } },
  { id: "cto", name: "Mustafa Imran", title: "Chief Technology Officer", location: null, photo: "/img/leaders/mustafa-imran.webp", bio: null, linkedin: null, ar: { name: "مصطفى عمران", title: "الرئيس التقني" } },
  { id: "milon", name: "Milon", title: "Head of Technology Operations", location: "Dubai, UAE", photo: "/img/leaders/milon.webp", bio: null, linkedin: null, ar: { name: "ميلون", title: "رئيس العمليات التقنية", location: "دبي، الإمارات" } },
  { id: "jabed", name: "Abu Sadek Jabed", title: "Head of Partnerships & Alliances", location: null, photo: "/img/leaders/abu-sadek-jabed.webp", bio: null, linkedin: null, ar: { name: "أبو صادق جابد", title: "رئيس الشراكات والتحالفات" } },
];

/** Card heading: the name, or the role while the name is still to come. */
export const leaderHeading = (l: Leader, locale: "en" | "ar" = "en") => (locale === "ar" ? l.ar?.name ?? l.ar?.title : undefined) ?? l.name ?? l.title ?? "GulfNext Digital leadership";
/** Subheading: the title, shown only when the heading is the name. */
export const leaderSub = (l: Leader, locale: "en" | "ar" = "en") => (l.name ? (locale === "ar" ? l.ar?.title ?? null : l.title) : null);
export const leaderLocation = (l: Leader, locale: "en" | "ar" = "en") => (locale === "ar" ? l.ar?.location ?? null : l.location);
