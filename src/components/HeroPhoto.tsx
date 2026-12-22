import Image from "next/image";

/** Full-bleed photo behind a page hero. Put it first inside a `relative isolate overflow-hidden on-photo` section. */
export function HeroPhoto({ src, position = "50% 50%" }: { src: string; position?: string }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 bg-navy-900">
      <div data-drift className="absolute -inset-y-[10%] inset-x-0">
        <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,58,0.94)_0%,rgba(11,31,58,0.78)_45%,rgba(11,31,58,0.35)_100%)] max-md:bg-[rgba(11,31,58,0.82)] rtl:bg-[linear-gradient(270deg,rgba(11,31,58,0.94)_0%,rgba(11,31,58,0.78)_45%,rgba(11,31,58,0.35)_100%)]" />
    </div>
  );
}
