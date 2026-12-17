import Image from "next/image";
import clsx from "clsx";

/** Wide editorial image with a gentle reveal. Use for visual breaks between text sections. */
export function Figure({ src, alt, className, ratio = "aspect-[16/7]", sizes = "(min-width:1440px) 1288px, 100vw", priority }: {
  src: string; alt: string; className?: string; ratio?: string; sizes?: string; priority?: boolean;
}) {
  return (
    <figure data-reveal className={clsx("relative w-full overflow-hidden rounded-sm bg-sand-100", ratio, className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </figure>
  );
}
