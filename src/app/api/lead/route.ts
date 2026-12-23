import { site } from "@/lib/site";

/**
 * Lead intake for every form on the site.
 * - Spam: hidden honeypot field "company_website" must be empty, and the form must take > 2s to fill.
 * - Delivery: emails info@gulfnextdigital.com via Resend when RESEND_API_KEY is set
 *   (sender from LEAD_FROM, default "GulfNext Website <leads@gulfnextdigital.com>").
 * - CRM / sheet: also POSTs the lead as JSON to LEAD_WEBHOOK_URL when set (Google Apps Script, Zapier, HubSpot…).
 */
export async function POST(req: Request) {
  let data: Record<string, string> = {};
  try {
    const ct = req.headers.get("content-type") || "";
    data = ct.includes("application/json") ? await req.json() : Object.fromEntries((await req.formData()).entries()) as Record<string, string>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the honeypot or submit instantly: pretend success, store nothing.
  const started = Number(data._t || 0);
  if (data.company_website || (started && Date.now() - started < 2000)) return Response.json({ ok: true });

  const email = String(data.email || "").trim();
  const name = String(data.name || "").trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
    return Response.json({ ok: false, error: "Please add your name and a valid email." }, { status: 422 });
  }
  if (data.consent !== "yes" && data.consent !== "on") {
    return Response.json({ ok: false, error: "Please accept the privacy notice so we can reply." }, { status: 422 });
  }

  const clean = Object.fromEntries(Object.entries(data).filter(([k]) => !k.startsWith("_") && k !== "company_website").map(([k, v]) => [k, String(v).slice(0, 4000)]));
  const lead = { ...clean, receivedAt: new Date().toISOString(), page: req.headers.get("referer") || "" };
  const tasks: Promise<unknown>[] = [];

  if (process.env.RESEND_API_KEY) {
    const rows = Object.entries(lead).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5A6A7E">${k}</td><td style="padding:4px 0">${String(v).replace(/</g, "&lt;")}</td></tr>`).join("");
    tasks.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM || "GulfNext Website <leads@gulfnextdigital.com>",
        to: [site.email],
        reply_to: email,
        subject: `New ${clean.intent || "website"} enquiry from ${name}`,
        html: `<table>${rows}</table>`,
      }),
    }).then((r) => { if (!r.ok) throw new Error(`Resend ${r.status}`); }));
  }
  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(fetch(process.env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) })
      .then((r) => { if (!r.ok) throw new Error(`Webhook ${r.status}`); }));
  }

  if (!tasks.length) {
    console.warn("[lead] No RESEND_API_KEY or LEAD_WEBHOOK_URL set; lead not delivered:", lead);
    return Response.json({ ok: false, error: `Our form is not connected yet. Please email ${site.email}.` }, { status: 503 });
  }
  const results = await Promise.allSettled(tasks);
  if (results.every((r) => r.status === "rejected")) {
    console.error("[lead] delivery failed", results);
    return Response.json({ ok: false, error: `We could not send your message. Please email ${site.email}.` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
