// Which GoHighLevel custom field each form answer is saved in. The ids belong to
// the BDA Technologies account: another account needs its own.

import type { Touch } from "./attribution.ts";

export const GHL_FIELDS = {
  pageSource: "9SrE2BqAumcvaZMeESO6", // Page Source
  message: "JosvttHDG4Th3e8kd4xc", // Business Challenge
  interest: "Dd1Ff9ZxlogCbg8TxFp7", // Enquiry Type
  audienceSize: "5p7KiOHO70suIxvC1fer", // Audience Size
  format: "uO5pXFE2IQLLqIvUSJjz", // Training Mode
  eventDate: "GtXVDTetmD4zd6UqfbRm", // Event Date
  utmSource: "SVSzm02xL7CQy5mifXko", // UTM Source
  utmMedium: "uuk2lXoH3CB4ijM99dq6", // UTM Medium
  utmCampaign: "wfZpbvaD85Pb7kZPL8rh", // UTM campaign
  utmCampaignId: "f6RryoPkUxkUv76mRCry", // UTM Campaign ID
  utmTerm: "YtB7uWhVtr395JaO1eUF", // UTM Term
  utmContent: "hZNn6MRPlv2IFIIZ1DLu", // UTM Content
  utmReferrer: "5HbZC6ZAgioU6e3wdzD6", // UTM referrer
} as const;

// Training Mode is a dropdown that accepts only these options. "Not sure yet"
// has no match, so it stays in the note.
const TRAINING_MODE: Record<string, string> = {
  "In person": "Offline",
  Virtual: "Online",
  Hybrid: "Hybrid",
};

type Answers = {
  pageUrl: string;
  challenge?: string;
  interest?: string;
  audienceSize?: string;
  format?: string;
  eventDate?: string;
};

/**
 * The filled answers as custom fields. Empty ones are left out so they never
 * blank a saved value. Pass a touch only for a new contact: an existing one
 * keeps the source it first came from.
 */
export function customFieldsFor(data: Answers, touch?: Touch) {
  const values: Partial<Record<keyof typeof GHL_FIELDS, string>> = {
    pageSource: data.pageUrl,
    message: data.challenge,
    interest: data.interest,
    audienceSize: data.audienceSize,
    format: data.format ? TRAINING_MODE[data.format] : undefined,
    eventDate: data.eventDate,
    utmSource: touch?.source,
    utmMedium: touch?.medium,
    utmCampaign: touch?.campaign,
    utmCampaignId: touch?.id,
    utmTerm: touch?.term,
    utmContent: touch?.content,
    utmReferrer: touch?.referrer,
  };
  return (Object.keys(GHL_FIELDS) as (keyof typeof GHL_FIELDS)[]).flatMap((key) => {
    const fieldValue = values[key];
    return fieldValue ? [{ id: GHL_FIELDS[key], fieldValue }] : [];
  });
}
