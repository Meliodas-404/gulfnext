import Image from "next/image";

/** The real Business Brain command centre in a desktop window, turned slightly toward the hero copy. */
export function BrainDesktop({ alt }: { alt: string }) {
  return (
    <div data-reveal className="w-full min-w-0 [perspective:1800px]">
      <div dir="ltr" className="overflow-hidden rounded-[12px] border border-white/20 bg-[#f7f5f4] shadow-[0_50px_120px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out hover:transform-none motion-reduce:transform-none lg:[transform:rotateY(-9deg)_rotateX(3deg)] lg:rtl:[transform:rotateY(9deg)_rotateX(3deg)]">
        <div aria-hidden className="flex gap-1.5 border-b border-black/10 bg-[#e9e7e8] px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="relative aspect-[1440/1040]">
          <Image src="/img/bb-shot-command.webp" alt={alt} fill priority quality={90} sizes="(min-width: 1024px) 760px, 100vw" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}
