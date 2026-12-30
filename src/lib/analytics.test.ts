import { test } from "node:test";
import assert from "node:assert/strict";
import { contactClickEvent, GTM_SCRIPT } from "./analytics.ts";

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
