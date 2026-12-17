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
};

export const leaders: Leader[] = [
  { id: "ceo", name: "Gourab Krishna Gupta", title: "Chief Executive Officer", location: null, photo: "/img/leaders/gourab-krishna-gupta.webp", bio: null, linkedin: null },
  { id: "cto", name: "Mustafa Imran", title: "Chief Technology Officer", location: null, photo: "/img/leaders/mustafa-imran.webp", bio: null, linkedin: null },
  { id: "milon", name: "Milon", title: null, location: "Dubai, UAE", photo: null, bio: null, linkedin: null },
  { id: "jabed", name: "Abu Sadek Jabed", title: "Head of Partnerships & Alliances, International Sales", location: null, photo: "/img/leaders/abu-sadek-jabed.webp", bio: null, linkedin: null },
];

/** Card heading: the name, or the role while the name is still to come. */
export const leaderHeading = (l: Leader) => l.name ?? l.title ?? "GulfNext Digital leadership";
/** Subheading: the title, shown only when the heading is the name. */
export const leaderSub = (l: Leader) => (l.name ? l.title : null);
