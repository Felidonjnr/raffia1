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
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }

    const apiKey = process.env.BREVO_API_KEY;
    const listId = Number(process.env.BREVO_LIST_ID);
    if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
      console.error("Newsletter integration is missing BREVO_API_KEY or BREVO_LIST_ID.");
      return res.status(503).json({ error: "Subscription service is not configured." });
    }

    const response = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    });

    if (!response.ok) {
      const details = await response.text();
      console.error("Brevo contact sync failed:", response.status, details.slice(0, 500));
      return res.status(502).json({ error: "We could not complete your subscription right now. Please try again shortly." });
    }

    // Sync the same validated signup into the shared Google Sheet.
    // Apps Script upserts by normalized email, so retries never create duplicate rows.
    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const sheetsWebhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
    let sheetsSynced = false;

    if (sheetsWebhookUrl && sheetsWebhookSecret) {
      try {
        const sheetsResponse = await fetch(sheetsWebhookUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            secret: sheetsWebhookSecret,
            email,
            consent: true,
            source,
            brevoStatus: "synced",
            subscribedAt: new Date().toISOString(),
          }),
        });
        const sheetsResponseText = await sheetsResponse.text();
        let sheetsResult: Record<string, unknown> = {};
        try {
          sheetsResult = JSON.parse(sheetsResponseText) as Record<string, unknown>;
        } catch {
          // Google Apps Script may return an HTML access/error page instead of JSON.
        }
        sheetsSynced = sheetsResponse.ok && sheetsResult?.ok === true;
        if (!sheetsSynced) {
          // Log response diagnostics without logging the webhook secret or subscriber email.
          console.error("Newsletter Google Sheets sync failed:", {
            status: sheetsResponse.status,
            contentType: sheetsResponse.headers.get("content-type"),
            finalUrl: new URL(sheetsResponse.url).host,
            response: sheetsResponseText.slice(0, 700),
          });
        }
      } catch (sheetsError) {
        console.error("Newsletter Google Sheets sync failed:", sheetsError);
      }
    } else {
      console.error("Newsletter Google Sheets sync skipped: webhook URL or secret is missing.");
    }

    // Mirror the successful signup into the protected Raffia subscriber table.
    // The Edge Function records consent before attempting its idempotent Brevo sync.
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const publishableKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (supabaseUrl && publishableKey) {
      try {
        const recordResponse = await fetch(supabaseUrl + "/functions/v1/newsletter-subscribe", {
          method: "POST",
          headers: { apikey: publishableKey, "content-type": "application/json" },
          body: JSON.stringify({ email, consent: true, source, website: "", recordOnly: true }),
        });
        if (!recordResponse.ok) console.error("Newsletter database mirror returned:", recordResponse.status);
      } catch (recordError) {
        console.error("Newsletter database mirror failed:", recordError);
      }
    } else {
      console.error("Newsletter database mirror skipped: Supabase URL or publishable key is missing.");
    }

    return res.status(200).json({ ok: true, synced: true, sheetsSynced });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return res.status(500).json({ error: "Unable to process your subscription right now." });
  }
}
