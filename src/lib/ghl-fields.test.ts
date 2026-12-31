import { test } from "node:test";
import assert from "node:assert/strict";
import { customFieldsFor, GHL_FIELDS } from "./ghl-fields.ts";

const asMap = (fields: ReturnType<typeof customFieldsFor>) =>
  Object.fromEntries(fields.map((f) => [f.id, f.fieldValue]));

test("contact form answers go to their custom fields", () => {
  const sent = asMap(
    customFieldsFor({
      pageUrl: "https://ambesh.com/contact",
      challenge: "Train my team",
      interest: "Speaking & Keynotes",
      audienceSize: "25 to 50",
      format: "In person",
      eventDate: "2027-02-10",
    }),
  );
  assert.deepEqual(sent, {
    [GHL_FIELDS.pageSource]: "https://ambesh.com/contact",
    [GHL_FIELDS.message]: "Train my team",
    [GHL_FIELDS.interest]: "Speaking & Keynotes",
    [GHL_FIELDS.audienceSize]: "25 to 50",
    [GHL_FIELDS.format]: "Offline",
    [GHL_FIELDS.eventDate]: "2027-02-10",
  });
});

test("empty answers and formats the dropdown lacks are left out", () => {
  const sent = customFieldsFor({
    pageUrl: "https://ambesh.com/book",
    challenge: "",
    interest: "",
    audienceSize: "",
    format: "Not sure yet",
    eventDate: "",
  });
  assert.deepEqual(
    sent.map((f) => f.id),
    [GHL_FIELDS.pageSource],
  );
});

test("a new contact also gets its UTM fields", () => {
  const sent = asMap(
    customFieldsFor(
      { pageUrl: "https://ambesh.com/" },
      { source: "google", medium: "cpc", campaign: "ai", id: "42", landingPage: "/", at: "" },
    ),
  );
  assert.equal(sent[GHL_FIELDS.utmSource], "google");
  assert.equal(sent[GHL_FIELDS.utmMedium], "cpc");
  assert.equal(sent[GHL_FIELDS.utmCampaign], "ai");
  assert.equal(sent[GHL_FIELDS.utmCampaignId], "42");
  assert.equal(GHL_FIELDS.utmTerm in sent, false);
});
