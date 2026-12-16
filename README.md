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

## TODO before running ads

- [ ] Replace the placeholder phone/WhatsApp number `+91 99999 99999`
      everywhere (search for `99999` and `919999999999` in `index.html`),
      including the JSON-LD block.
- [ ] Wire the lead form to a real lead endpoint. The submit handler in
      `index.html` is demo-only and clearly commented where to add the
      `fetch()` call.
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
