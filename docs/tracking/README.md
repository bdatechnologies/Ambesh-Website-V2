# Website tracking standard (pilot: ambesh.com)

| Piece | File |
| --- | --- |
| Event names, parameters, GTM loader, consent defaults | `src/lib/analytics.ts` |
| Scroll, time on page, sections, form funnel | `src/lib/page-tracking.ts` |
| Saved cookie choice (Consent Mode v2) | `src/lib/consent.ts`, `src/components/CookieConsent.tsx` |
| First and last touch (UTM, gclid, fbclid) | `src/lib/attribution.ts` |
| Tag Manager container | `docs/tracking/make-gtm-container.py` |

To reuse: change `WEBSITE_ID`, `GTM_ID`, `LIVE_HOST` and the IDs in the script, and give each public form a `data-form-id`.

GA4 measures page views, sessions, first visits, outbound clicks, downloads and site search itself. Do not add events for these.

## IDs (ambesh.com)
- GA4 account 375554303, property 513617898, stream 13009597137, `G-EVW4V6R9VY`
- Tag Manager account 6324380702, container 235438331, `GTM-5HMW8Q3H`
- Clarity project `1016z6u7nmv`
- Search Console domain property `ambesh.com`

## Not connected yet
Meta Conversions API (needs a server-side access token), ProspectFlow CRM events (`lead_qualified`, `meeting_attended`, `deal_won`), booking and payment events (the site has neither), video events (the site has no player).

## AdsAssist pixel
Tag Manager loads it only while advertising consent is granted (by default outside Europe, after "Accept" inside it), because it sends what visitors type into forms before they submit. Its server setting "require consent" is off for this site key; turning it on is a second safeguard, because the tag and the site already call `adsassist.consent`. Forms marked `data-adsassist-manual` report a lead only after the CRM accepts it.

## QA checklist
1. Open the site with a test UTM link, visit a service page, click a call-to-action.
2. Submit a test enquiry. Check exactly one `generate_lead` in GA4 Realtime or DebugView.
3. Check the CRM note shows the campaign.
4. The banner shows only for European timezones; elsewhere open it from "Cookie settings". Reject cookies in a new private window and repeat: no `_ga` or `_clck` cookies, no Clarity recording.
5. Check on mobile and desktop.

## Meta Pixel
ID 263180316356883, loaded by Tag Manager only while advertising consent is granted. PageView on load and route changes, Lead on `generate_lead`. Automatic configuration is off. Turn off automatic advanced matching in Events Manager as well.
