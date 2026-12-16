// Lead email Worker: receives form leads from the landing page and emails
// them via Resend. The Resend API key is a Worker secret ((env.RESEND_API_KEY || env['Resend-api-key']))
// and never appears in the public page or this repo.
//
// Set the secret with a NEW Resend sending-access key made only for this
// Worker:  npx wrangler secret put RESEND_API_KEY

const ALLOWED_ORIGIN = "https://sachindeepcleaning-coder.github.io";
const FROM = "Sachin Deep Cleaning <leads@sachindeepcleaning.shop>";
const TO = ["Sachindeepcleaning@gmail.com"];

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) },
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== "POST") {
      return json({ ok: false, error: "method_not_allowed" }, 405, origin);
    }
    if (origin && origin !== ALLOWED_ORIGIN) { // native app sends no Origin
      return json({ ok: false, error: "origin_not_allowed" }, 403, origin);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: "bad_json" }, 400, origin);
    }

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (data.honeypot) return json({ ok: true }, 200, origin);

    const name = String(data.name || "").trim().slice(0, 100);
    const phone = String(data.phone || "").replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, "");
    const bhk = String(data.bhk || "").trim().slice(0, 20);
    const area = String(data.area || "").trim().slice(0, 300);

    if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) || !bhk || area.length < 2) {
      return json({ ok: false, error: "invalid_fields" }, 400, origin);
    }
    if (!(env.RESEND_API_KEY || env['Resend-api-key'])) {
      return json({ ok: false, error: "not_configured" }, 500, origin);
    }

    const timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST";
    const subject = `New Lead: Home Deep Cleaning Gurgaon - ${name} ${phone}`;
    const text = [
      "New lead from Google Ads landing page",
      "",
      `Name: ${name}`,
      `Phone: +91 ${phone}`,
      `Home size: ${bhk}`,
      `Area: ${area}`,
      `Time: ${timestamp}`,
      "",
      `Call: tel:+91${phone}`,
      `WhatsApp: https://wa.me/91${phone}`,
    ].join("\n");
    const html = `<h2>New lead: Home Deep Cleaning Gurgaon</h2>
<p><strong>Name:</strong> ${escapeHtml(name)}<br>
<strong>Phone:</strong> <a href="tel:+91${phone}">+91 ${phone}</a><br>
<strong>Home size:</strong> ${escapeHtml(bhk)}<br>
<strong>Area:</strong> ${escapeHtml(area)}<br>
<strong>Time:</strong> ${escapeHtml(timestamp)}</p>
<p><a href="https://wa.me/91${phone}">Chat on WhatsApp</a></p>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${(env.RESEND_API_KEY || env['Resend-api-key'])}`,
        "Content-Type": "application/json",
        "User-Agent": "lead-email-worker/1.0",
      },
      body: JSON.stringify({ from: FROM, to: TO, subject, text, html }),
    });

    if (!res.ok) return json({ ok: false, error: "send_failed" }, 502, origin);
    return json({ ok: true }, 200, origin);
  },
};
