import { pageMeta } from "@/lib/seo";
import { LegalTabs } from "./_components/LegalTabs";

export const metadata = pageMeta({
  title: "Privacy Policy, Terms and Cookies",
  description: "GulfNext Digital privacy policy, terms of use and cookie policy. Your data stays in the UAE or KSA under UAE and KSA PDPL, and we never sell it.",
  path: "/legal",
});

export default function LegalPage() {
  return <LegalTabs />;
}
