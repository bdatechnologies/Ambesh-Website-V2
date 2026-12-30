import { test } from "node:test";
import assert from "node:assert/strict";
import { emailEnquiry } from "./enquiry-email.ts";

function reply(json: unknown, sent: Record<string, string>[] = []) {
  globalThis.fetch = (async (_url: string, init: { body: string }) => {
    sent.push(JSON.parse(init.body));
    return { ok: true, json: async () => json };
  }) as unknown as typeof fetch;
  return sent;
}

test("an accepted enquiry carries the filled fields only", async () => {
  const sent = reply({ success: "true" });
  assert.equal(await emailEnquiry({ name: "A", email: "a@example.com", phone: "" }), true);
  assert.equal(sent[0].Name, "A");
  assert.equal(sent[0].email, "a@example.com");
  assert.equal("Phone / WhatsApp" in sent[0], false);
});

test("an unactivated or unreachable service is not a success", async () => {
  reply({ success: "false", message: "This form needs Activation" });
  assert.equal(await emailEnquiry({ email: "a@example.com" }), false);
  globalThis.fetch = (async () => {
    throw new Error("offline");
  }) as unknown as typeof fetch;
  assert.equal(await emailEnquiry({ email: "a@example.com" }), false);
});
