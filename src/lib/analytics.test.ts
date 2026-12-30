import { test } from "node:test";
import assert from "node:assert/strict";
import { contactClickEvent, GTM_SCRIPT, linkEvents, needsConsent, redact, safeDestination, pageType } from "./analytics.ts";

test("contact links map to their events", () => {
  assert.equal(contactClickEvent("https://wa.me/918929465115?text=Hi"), "whatsapp_click");
  assert.equal(contactClickEvent("https://api.whatsapp.com/send?phone=91"), "whatsapp_click");
  assert.equal(contactClickEvent("tel:+918929465115"), "phone_click");
  assert.equal(contactClickEvent("mailto:hello@ambesh.com"), "email_click");
  assert.equal(contactClickEvent("/contact"), null);
  assert.equal(contactClickEvent("https://wa.me.example.com/"), null);
});

function loadedScripts(hostname: string, pathname: string): string[] {
  const added: string[] = [];
  const window = { location: { hostname, pathname } } as Record<string, unknown>;
  const document = {
    createElement: () => ({}),
    head: { appendChild: (s: { src: string }) => added.push(s.src) },
  };
  new Function("window", "document", GTM_SCRIPT)(window, document);
  return added;
}

test("the container loads on the live site only, never in admin", () => {
  assert.equal(loadedScripts("ambesh.com", "/contact").length, 1);
  assert.equal(loadedScripts("www.ambesh.com", "/").length, 1);
  assert.equal(loadedScripts("localhost", "/").length, 0);
  assert.equal(loadedScripts("preview.vercel.app", "/").length, 0);
  assert.equal(loadedScripts("ambesh.com", "/admin/pages").length, 0);
});

test("call-to-action links map to their named events", () => {
  assert.deepEqual(linkEvents("/contact?service=training", "Book training"), ["training_enquiry_click"]);
  assert.deepEqual(linkEvents("/contact?service=strategy", "Work with me"), ["book_call_click"]);
  assert.deepEqual(linkEvents("https://www.linkedin.com/in/x", ""), ["social_click"]);
  assert.deepEqual(linkEvents("/book", "The book"), ["book_click"]);
  assert.deepEqual(linkEvents("/bookings", ""), []);
});

test("link text and destinations carry no contact details", () => {
  assert.equal(redact("Email  hello@ambesh.com or +91 89294 65115"), "Email [email] or [phone]");
  assert.equal(safeDestination("mailto:hello@ambesh.com?body=x"), "mailto:");
  assert.equal(safeDestination("https://wa.me/918929465115?text=Hi"), "https://wa.me/[phone]");
  assert.equal(pageType("/"), "homepage");
  assert.equal(pageType("/work/acme"), "work_detail");
});

test("only visitors who must agree first are asked", () => {
  for (const zone of ["Europe/London", "Europe/Berlin", "Atlantic/Reykjavik", "Asia/Nicosia", ""]) {
    assert.equal(needsConsent(zone), true, zone);
  }
  for (const zone of ["Asia/Kolkata", "America/New_York", "Asia/Dubai", "Australia/Sydney", "Atlantic/Bermuda"]) {
    assert.equal(needsConsent(zone), false, zone);
  }
});
