# Home Deep Cleaning Gurgaon — Google Ads Landing Page (Test)

A single-file test landing page for a Google Ads destination page:
**"Home Deep Cleaning Service in Gurgaon"**.

## What it is

- `index.html` — one self-contained file. Inline CSS and JS, no external
  assets, no build step. Mobile-first and fast.
- Conversion-focused layout: hero matching the ad intent, starting price
  ₹2,500, trust strip, lead form (name, phone, BHK, area) with client-side
  validation, click-to-call and WhatsApp buttons, sticky call bar on mobile.
- Sections: what's included, pricing by BHK, how it works (3 steps), areas
  served in Gurgaon, FAQ, footer with test-page disclaimer.
- SEO/ads basics: title, meta description, Open Graph tags, LocalBusiness
  JSON-LD, canonical and GTM placeholders in comments.
- Real phone/WhatsApp: +91 92679 05943.
- `worker/lead-email.js` — Cloudflare Worker that emails form leads to
  Sachindeepcleaning@gmail.com via Resend.

## Preview with GitHub Pages

1. Push this folder to a public GitHub repo (e.g. `test-landing`).
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", choose **Deploy from a branch**, branch
   `main`, folder `/ (root)`, then save.
4. After a minute the page is live at
   `https://<username>.github.io/<repo>/`.

You can also preview locally by opening `index.html` in any browser.

## Test prices (verify before ads)

These are placeholder test prices shown on the page:

| Home size | Price |
| --- | --- |
| 1BHK | ₹2,500 |
| 2BHK | ₹3,500 |
| 3BHK | ₹4,500 |
| 4BHK | ₹5,500 |
| 5BHK | ₹6,500 |

## Lead email flow

```text
Visitor fills form on GitHub Pages
  -> POST JSON to Cloudflare Worker (worker/lead-email.js)
  -> Worker validates + honeypot check
  -> Worker calls Resend API with secret key
  -> Email lands in Sachindeepcleaning@gmail.com
  -> Page shows success + fires GTM generate_lead only after {ok:true}
```

Security: the Resend API key is **never** in `index.html` or this repo.
Anyone can view a public page's source, so a key there would be stolen and
abused. The key lives only as a Cloudflare Worker secret. CORS is restricted
to `https://sachindeepcleaning-coder.github.io`.

## Deploy the lead Worker (one time)

1. Create a **new** Resend API key with **Sending access** (name it
   `lead-email-worker`). Do not reuse a key from anywhere else.
2. Deploy the Worker:

   ```bash
   cd worker
   npx wrangler deploy
   npx wrangler secret put RESEND_API_KEY
   ```

   Paste the new key when prompted. It is stored as a Worker secret.
3. Copy the deployed URL, e.g. `https://lead-email.<your-subdomain>.workers.dev`.
4. In `index.html`, replace `YOUR-SUBDOMAIN` in `LEAD_ENDPOINT` with that
   subdomain.
5. Commit and push. Submit a test lead and confirm the email arrives at
   Sachindeepcleaning@gmail.com (check spam/promotions too).

Sender is `leads@sachindeepcleaning.shop` (domain must stay verified in
Resend). If the page moves to a custom domain, update `ALLOWED_ORIGIN` in
`worker/lead-email.js` and redeploy.

## TODO before running ads

- [x] Real phone/WhatsApp number +91 92679 05943 everywhere, including JSON-LD.
- [ ] Deploy the lead Worker above and set the real `LEAD_ENDPOINT`.
- [ ] Add Google Tag Manager (head snippet + noscript) and fire the
      `generate_lead` event only after the lead endpoint confirms success.
      Conversion tracking for calls and WhatsApp clicks should also be set up.
- [ ] Verify all prices and offers, and update the pricing cards, form
      options, hero and FAQ together.
- [ ] Set the real canonical URL and `og:url` / `og:image`.
- [ ] Replace the generic trust strip with real ratings only if they can be
      substantiated (Google Ads policy on testimonials/ratings).
- [ ] Add a privacy policy page and link it in the footer (required for
      lead-gen ads and DPDP compliance).
- [ ] Point the ad's final URL to the live page (custom domain preferred
      over `github.io` for trust and Quality Score).
