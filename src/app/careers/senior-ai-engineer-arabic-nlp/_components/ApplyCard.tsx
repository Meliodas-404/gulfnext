"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui";

const meta = [["LOCATION", "Dubai, UAE"], ["TYPE", "Full time · Hybrid"], ["SALARY", "Competitive, tax free"]];

export function ApplyCard() {
  const [file, setFile] = useState<string>("");
  const [error, setError] = useState("");
  const router = useRouter();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!file) { setError("Please attach your CV as a PDF."); document.getElementById("cv")?.focus(); return; }
    router.push("/thank-you");
  };

  return (
    <aside aria-label="Apply for this role" data-reveal className="w-full rounded-sm border border-line-strong bg-surface p-6 md:p-8 lg:sticky lg:top-28 lg:w-[400px] lg:shrink-0">
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <dl className="border-t border-line">
          {meta.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-line py-3.5">
              <dt className="font-mono text-[11px] tracking-[0.12em] text-subtle">{k}</dt>
              <dd className="text-right text-sm leading-[18px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <div>
          <label htmlFor="cv"
            className={clsx("group flex cursor-pointer flex-col items-center gap-2 rounded-sm border border-dashed p-7 text-center transition-colors hover:border-primary focus-within:border-primary",
              error ? "border-danger" : "border-line-strong")}>
            <Upload aria-hidden strokeWidth={1.6} className="size-6 text-primary transition-transform group-hover:-translate-y-0.5" />
            <span className="text-sm leading-[18px] text-fg">{file || "Upload CV (PDF)"}</span>
            <input id="cv" name="cv" type="file" accept="application/pdf,.pdf" required aria-describedby="cv-err"
              aria-invalid={error ? true : undefined} className="sr-only"
              onChange={(e) => { const f = e.target.files?.[0]; setFile(f ? f.name : ""); setError(""); }} />
          </label>
          <p id="cv-err" aria-live="polite" className="mt-2 min-h-4 text-xs text-danger">{error}</p>
        </div>
        <div className="[&>button]:flex [&>button]:w-full"><Button type="submit" className="w-full">Apply now</Button></div>
        <p className="text-center text-xs leading-4 text-subtle">We reply to every applicant within 7 days.</p>
      </form>
    </aside>
  );
}
