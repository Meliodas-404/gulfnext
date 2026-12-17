import { pageMeta } from "@/lib/seo";
import { LegalTabs } from "./_components/LegalTabs";

export const metadata = pageMeta({
  title: "Privacy Policy, Terms and Cookies",
  description: "GulfNext Digital privacy policy, terms of use and cookie policy. Written to align with UAE PDPL and KSA PDPL. We never sell your personal data.",
  path: "/legal",
});

export default function LegalPage() {
  return <LegalTabs />;
}
