import { preload } from "react-dom";

/**
 * Full bleed hero photo served straight from the CDN as ready made WebP files
 * (960 px for phones, 2000 px for larger screens), so the first visit never waits on
 * on demand image resizing. Preloaded at high priority because it is the page's LCP.
 * `name` maps to /img/<name>-960.webp and /img/<name>.webp.
 */
export function HeroImage({ name, position = "50% 50%" }: { name: string; position?: string }) {
  const srcSet = `/img/${name}-960.webp 960w, /img/${name}.webp 2000w`;
  preload(`/img/${name}.webp`, { as: "image", imageSrcSet: srcSet, imageSizes: "100vw", fetchPriority: "high" });
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/img/${name}.webp`} srcSet={srcSet} sizes="100vw" alt="" fetchPriority="high" decoding="async"
      className="absolute inset-0 size-full object-cover" style={{ objectPosition: position }} />
  );
}
