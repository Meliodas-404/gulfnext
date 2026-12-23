import Image from "next/image";
import { Mark } from "@/components/brand";

/**
 * GulfNext photo frame: an emerald gradient border that slowly sweeps around, corner
 * brackets, a chevron tab with the number, a slow drift on the photo, a light sheen and a
 * floating glass caption. CSS only; still for reduce motion.
 */
export function BrandFrame({ src, alt, n, caption, sizes = "(min-width:1024px) 50vw, 100vw", ratio = "aspect-[4/3]" }: {
  src: string; alt: string; n?: string; caption?: string; sizes?: string; ratio?: string;
}) {
  return (
    <figure className="brand-frame group">
      <span aria-hidden className="bf-corner bf-tl" /><span aria-hidden className="bf-corner bf-tr" />
      <span aria-hidden className="bf-corner bf-bl" /><span aria-hidden className="bf-corner bf-br" />
      <div className={`relative ${ratio} overflow-hidden rounded-[4px] bg-navy-900`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="bf-img object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,27,41,0.05)_40%,rgba(12,27,41,0.55)_100%)]" />
        <span aria-hidden className="bf-sheen" />
        <span aria-hidden className="bf-grid" />
      </div>
      {n && (
        <span className="bf-tab">
          <Mark className="h-[14px] w-[14px]" />
          <span>{n}</span>
        </span>
      )}
      {caption && <figcaption className="bf-cap">{caption}</figcaption>}
    </figure>
  );
}
