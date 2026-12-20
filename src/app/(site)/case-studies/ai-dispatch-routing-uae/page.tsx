import { notFound } from "next/navigation";

/** Unpublished until the client confirms it in writing (Round 2 brief, section 4). */
export const metadata = { robots: { index: false, follow: false } };

export default function UnpublishedPage() {
  notFound();
}
