"use client";

/** Posts a form to /api/lead. Returns null on success or an error message to show. */
export async function submitLead(form: HTMLFormElement, intent: string): Promise<string | null> {
  const fd = new FormData(form);
  fd.set("intent", intent);
  try {
    const r = await fetch("/api/lead", { method: "POST", body: fd });
    const j = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!r.ok || !j.ok) return j.error || "Something went wrong. Please try again.";
    window.gnTrack?.("generate_lead", { form: intent });
    try { sessionStorage.setItem("gn-lead", intent); } catch {}
    return null;
  } catch {
    return "Network error. Please check your connection and try again.";
  }
}
