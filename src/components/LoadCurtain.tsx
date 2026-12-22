import { CHEVRON_PATH } from "@/components/brand";

/**
 * Brand intro on a full load or refresh only (layouts stay mounted on in-site navigation).
 * Pure CSS: the chevron draws, then the navy panel lifts away. Never blocks clicks; skipped
 * for reduce motion.
 */
export function LoadCurtain() {
  return (
    <div className="load-curtain" aria-hidden>
      <svg viewBox="0 0 95 134" className="load-mark"><path d={CHEVRON_PATH} /></svg>
      <span className="load-bar" />
    </div>
  );
}
