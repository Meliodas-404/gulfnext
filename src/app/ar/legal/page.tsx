import { pageMeta } from "@/lib/seo";
import { LegalTabs } from "../../(site)/legal/_components/LegalTabs";

export const metadata = pageMeta({
  title: "سياسة الخصوصية والشروط وملفات الارتباط",
  description: "سياسة الخصوصية وشروط الاستخدام وسياسة ملفات الارتباط لدى جلف نكست ديجيتال، المعدة بما يتوافق مع قانوني حماية البيانات في الإمارات والسعودية. لا نبيع بياناتك أبدًا.",
  path: "/legal",
  locale: "ar",
  enTitle: "Privacy Policy, Terms and Cookies",
});

export default function LegalPageAr() {
  return <LegalTabs />;
}
