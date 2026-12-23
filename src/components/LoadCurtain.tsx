import { MARK_ARROW, MARK_BOX, MARK_G } from "@/components/brand";

/**
 * Brand intro on a full load or refresh only (layouts stay mounted on in-site navigation).
 * Pure CSS: the mark draws, then the navy panel lifts away. Never blocks clicks; skipped
 * for reduce motion.
 */
export function LoadCurtain() {
  return (
    <div className="load-curtain" aria-hidden>
      <svg viewBox={MARK_BOX} className="load-mark"><path d={MARK_G} /><path d={MARK_ARROW} className="arrow" /></svg>
      <span className="load-bar" />
    </div>
  );
}
