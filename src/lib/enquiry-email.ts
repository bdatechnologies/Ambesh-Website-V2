// Emails a website form to Ambesh through FormSubmit, which needs no key. It
// has to be called from the browser, and the address must have confirmed the
// activation email FormSubmit sends on first use.

import { describeAttribution, type Attribution } from "./attribution.ts";

export const ENQUIRY_EMAIL = "hello@ambesh.com";
const ENDPOINT = `https://formsubmit.co/ajax/${ENQUIRY_EMAIL}`;

const LABELS = {
  name: "Name",
  email: "email", // FormSubmit uses this field as the reply-to address.
  phone: "Phone / WhatsApp",
  company: "Organisation",
  interest: "What brings them here",
  audienceSize: "Audience size",
  format: "Preferred format",
  eventDate: "Expected event date",
  challenge: "Message",
  serviceLabel: "Came from",
  pageUrl: "Page",
} as const;

export type Enquiry = Partial<Record<keyof typeof LABELS, string>> & { attribution?: Attribution };

/** True only when FormSubmit says it accepted the message. */
export async function emailEnquiry(data: Enquiry): Promise<boolean> {
  const body: Record<string, string> = {
    _subject: `Website enquiry: ${data.serviceLabel || data.interest || "Contact form"}`,
    _template: "table",
  };
  for (const [key, label] of Object.entries(LABELS)) {
    const value = data[key as keyof typeof LABELS];
    if (value) body[label] = value;
  }
  const source = describeAttribution(data.attribution);
  if (source.length) body.Source = source.join("\n").trim();
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
    const reply = (await res.json()) as { success?: boolean | string };
    return res.ok && String(reply.success) === "true";
  } catch {
    return false;
  }
}
