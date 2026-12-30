"""Builds the Tag Manager import file for one website.

Usage: python3 make-gtm-container.py > gtm-container.json
Import it in Tag Manager (Admin > Import container > Overwrite), then publish.
To reuse on another site, change the IDs below.
"""
import json

ACCOUNT, CONTAINER, PUBLIC_ID, SITE = "6324380702", "235438331", "GTM-5HMW8Q3H", "www.ambesh.com"
GA4_ID, CLARITY_ID = "G-EVW4V6R9VY", "1016z6u7nmv"
ADSASSIST_KEY = "aa_l4_IwcpExlLt-OpoB6gm5j3lcnMPw7Yv"  # public site key
META_PIXEL_ID = "263180316356883"

# Must match PARAM_KEYS and AnalyticsEvent in src/lib/analytics.ts.
PARAMS = ["cta_id", "cta_text", "cta_location", "destination_url", "page_type", "service_type",
          "lead_type", "form_id", "percent", "seconds", "section_name", "website_id"]
EVENTS = ["generate_lead", "newsletter_subscribe", "lead_magnet_download", "cta_click",
          "book_call_click", "ai_audit_click", "training_enquiry_click", "speaking_enquiry_click",
          "whatsapp_click", "phone_click", "email_click", "social_click", "book_click", "form_view",
          "form_start", "form_error", "form_submit_attempt", "form_abandon", "scroll_depth",
          "engaged_visitor", "section_view", "testimonial_view", "case_study_view", "page_not_found"]
CONVERSIONS = ["generate_lead", "newsletter_subscribe", "lead_magnet_download", "whatsapp_click"]

base = {"accountId": ACCOUNT, "containerId": CONTAINER}
text = lambda k, v: {"type": "TEMPLATE", "key": k, "value": v}
flag = lambda k, v: {"type": "BOOLEAN", "key": k, "value": v}
INIT, ALL_PAGES = "2147479573", "2147479553"


def trigger(i, name, events):
    match = {"type": "MATCH_REGEX", "parameter": [text("arg0", "{{_event}}"), text("arg1", "^(%s)$" % "|".join(events))]}
    return {**base, "triggerId": i, "name": name, "type": "CUSTOM_EVENT", "customEventFilter": [match]}


def variable(i, key):
    return {**base, "variableId": str(200 + i), "name": "DLV - " + key, "type": "v", "parameter": [
        {"type": "INTEGER", "key": "dataLayerVersion", "value": "2"}, flag("setDefaultValue", "false"), text("name", key)]}


def tag(i, name, kind, params, firing, once="ONCE_PER_EVENT", needs=None):
    t = {**base, "tagId": i, "name": name, "type": kind, "parameter": params, "firingTriggerId": firing if isinstance(firing, list) else [firing], "tagFiringOption": once}
    if needs:
        t["consentSettings"] = {"consentStatus": "NEEDED", "consentType": {"type": "LIST", "list": [{"type": "TEMPLATE", "value": needs}]}}
    return t


# Consent-gated loaders use ONCE_PER_EVENT: Tag Manager counts a blocked attempt
# as the one firing per page, which stopped them loading after "Accept".
rows = [{"type": "MAP", "map": [text("parameter", k), text("parameterValue", "{{DLV - %s}}" % k)]} for k in PARAMS]
clarity = '''<script type="text/javascript">
(function(c,l,a,r,i,t,y){if(c[a])return;c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","%s");
</script>''' % CLARITY_ID
# The tag only fires with advertising consent, so it can tell the pixel so.
adsassist = '''<script>
(function(){if(window.adsassist||window.__aaRequested)return;window.__aaRequested=true;var s=document.createElement("script");s.async=true;
s.src="https://api.adsassist.in/pixel.js?key=%s";
s.onload=function(){window.adsassist&&window.adsassist.consent(true)};
document.head.appendChild(s)})();
</script>''' % ADSASSIST_KEY
# autoConfig off: Meta does not read buttons and page content by itself. No
# visitor details are passed to init, so advanced matching sends nothing from us.
meta = '''<script>
(function(){if(window.fbq)return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
fbq("set","autoConfig",false,"%s");fbq("init","%s");fbq("track","PageView");})();
</script>''' % (META_PIXEL_ID, META_PIXEL_ID)
meta_lead = '<script>window.fbq&&window.fbq("track","Lead");</script>'
clarity_event = '<script>window.clarity&&window.clarity("event",{{Event}});</script>'

tags = [
    tag("1", "Google tag - GA4", "googtag", [text("tagId", GA4_ID)], INIT),
    tag("2", "GA4 - site events", "gaawe", [flag("sendEcommerceData", "false"), text("eventName", "{{Event}}"),
        text("measurementIdOverride", GA4_ID), {"type": "LIST", "key": "eventSettingsTable", "list": rows}], "101"),
    # Clarity waits for analytics consent, so a visitor who rejects is not recorded.
    tag("3", "Microsoft Clarity", "html", [text("html", clarity), flag("supportDocumentWrite", "false")], [ALL_PAGES, "103"], "ONCE_PER_EVENT", "analytics_storage"),
    tag("4", "Clarity - conversion tags", "html", [text("html", clarity_event), flag("supportDocumentWrite", "false")], "102", needs="analytics_storage"),
    # Sends what is typed into forms, so it waits for advertising consent.
    tag("5", "AdsAssist pixel", "html", [text("html", adsassist), flag("supportDocumentWrite", "false")], [ALL_PAGES, "103"], "ONCE_PER_EVENT", "ad_storage"),
    tag("6", "Meta Pixel", "html", [text("html", meta), flag("supportDocumentWrite", "false")], [ALL_PAGES, "103"], "ONCE_PER_EVENT", "ad_storage"),
    tag("7", "Meta Pixel - Lead", "html", [text("html", meta_lead), flag("supportDocumentWrite", "false")], "104", needs="ad_storage"),
]

version = {"path": f"accounts/{ACCOUNT}/containers/{CONTAINER}/versions/0", **base, "containerVersionId": "0",
    "container": {"path": f"accounts/{ACCOUNT}/containers/{CONTAINER}", **base, "name": SITE, "publicId": PUBLIC_ID, "usageContext": ["WEB"]},
    "tag": tags,
    "trigger": [trigger("101", "Site events", EVENTS), trigger("102", "Conversion events", CONVERSIONS),
                # So Clarity also starts when a visitor accepts after the page has loaded.
                trigger("103", "Consent changed", ["consent_update"]),
                trigger("104", "Lead accepted", ["generate_lead"])],
    "variable": [variable(i, k) for i, k in enumerate(PARAMS)],
    "builtInVariable": [{**base, "type": "EVENT", "name": "Event"}]}
print(json.dumps({"exportFormatVersion": 2, "exportTime": "2026-12-30 00:00:00", "containerVersion": version}, indent=2))
