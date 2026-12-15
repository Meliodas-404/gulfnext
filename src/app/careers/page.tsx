import { Clock, Globe, Heart, BookOpen } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { Eyebrow } from "@/components/ui";
import { jobs } from "@/content/jobs";
import { RolesList } from "./_components/RolesList";

export const metadata = pageMeta({
  title: "Careers at GulfNext Digital in Dubai and Riyadh",
  description: "Careers at GulfNext Digital. Open engineering, AI, sales and security roles in Dubai and Riyadh with tax free salaries, relocation and a learning budget.",
  path: "/careers",
});

const perks = [
  { label: "Tax free salaries", Icon: Clock },
  { label: "Visa and relocation", Icon: Globe },
  { label: "Family health cover", Icon: Heart },
  { label: "Learning budget", Icon: BookOpen },
];

export default function CareersPage() {
  return (
    <>
      <section aria-labelledby="careers-title" className="border-b border-line bg-[radial-gradient(ellipse_50%_70%_at_85%_20%,var(--navy)_0%,var(--bg)_70%)] pb-[72px] pt-[140px] lg:pt-[170px]">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <div data-reveal><Eyebrow>Careers</Eyebrow></div>
            <h1 id="careers-title" data-reveal className="h1 max-w-[860px] text-fg">Build the Gulf&apos;s next platforms.</h1>
          </div>
          <dl data-reveal className="flex gap-10">
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-4 text-muted">open roles</dt>
              <dd className="font-display text-[40px] font-bold leading-[48px] text-accent" data-count={jobs.length}>{jobs.length}</dd>
            </div>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-4 text-muted">cities</dt>
              <dd className="font-display text-[40px] font-bold leading-[48px] text-fg" data-count="2">2</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-label="Perks" className="border-b border-line">
        <ul className="container-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ label, Icon }, i) => (
            <li key={label} data-reveal className={`flex items-center gap-3.5 border-line py-6 sm:px-6 lg:py-8 ${i < 3 ? "border-b sm:border-b-0 lg:border-r" : ""} ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "sm:border-b lg:border-b-0" : ""} lg:first:pl-0 lg:last:pr-0`}>
              <Icon aria-hidden strokeWidth={1.6} className="size-6 shrink-0 text-primary" />
              <span className="text-[15px] leading-[18px] text-fg">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roles-title" className="pb-24 pt-16 lg:pb-40 lg:pt-24">
        <h2 id="roles-title" className="sr-only">Open roles</h2>
        <RolesList />
      </section>
    </>
  );
}
