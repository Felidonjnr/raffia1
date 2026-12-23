type VercelRequest = {
  method?: string;
  body?: unknown;
};
type VercelResponse = {
  setHeader(name: string, value: string): void;
  status(code: number): VercelResponse;
  json(body: unknown): void;
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<string, unknown>;
    const email = String(body.email ?? "").trim().toLowerCase();
    const consent = body.consent === true;
    const website = String(body.website ?? "");
    const source = String(body.source ?? "website").slice(0, 80);

    // Quietly accept bot submissions without forwarding them.
    if (website) return res.status(200).json({ ok: true });
    if (!consent) return res.status(400).json({ error: "Consent is required." });
    if (email.length > 254 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }

    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const publishableKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !publishableKey) {
      console.error("Newsletter integration is missing Supabase URL or publishable key.");
      return res.status(503).json({ error: "Subscription service is not configured." });
    }

    // The Supabase Edge Function is the single source of truth for database,
    // Brevo and Make/Google Sheets sync. Do not duplicate those integrations here.
    const response = await fetch(supabaseUrl.replace(/\\/$/, "") + "/functions/v1/newsletter-subscribe", {
      method: "POST",
      headers: {
        apikey: publishableKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, consent: true, source, website: "" }),
    });

    const responseText = await response.text();
    let result: Record<string, unknown> = {};
    try {
      result = JSON.parse(responseText) as Record<string, unknown>;
    } catch {
      console.error("Newsletter Edge Function returned a non-JSON response:", response.status);
      return res.status(502).json({ error: "We could not complete your subscription right now. Please try again shortly." });
    }

    if (!response.ok || result.ok !== true) {
      return res.status(response.status >= 400 && response.status < 600 ? response.status : 502)
        .json({ error: result.error || "We could not complete your subscription right now. Please try again shortly." });
    }

    return res.status(200).json({
      ok: true,
      synced: result.synced === true,
      sheetsSynced: result.sheetsSynced === true,
    });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return res.status(500).json({ error: "Unable to process your subscription right now." });
  }
}
