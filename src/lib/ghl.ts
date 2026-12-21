import { createServerFn } from "@tanstack/react-start";
import { describeAttribution, sanitizeAttribution, type Attribution } from "./attribution";

const GHL_API_BASE = "https://services.leadconnectorhq.com";
const GHL_API_VERSION = "2021-07-28";

type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interest?: string;
  audienceSize?: string;
  eventDate?: string;
  designation?: string;
  teamSize?: string;
  format?: string;
  timeline?: string;
  challenge?: string;
  serviceLabel?: string;
  pageUrl: string;
  attribution?: Attribution;
};

export const submitLeadToGHL = createServerFn({ method: "POST" })
  .validator((data: LeadPayload) => data)
  .handler(async ({ data }) => {
    const apiKey = process.env.LEADCONNECTOR_API_KEY;
    const locationId = process.env.LEADCONNECTOR_LOCATION_ID;

    if (!apiKey) {
      console.warn("LEADCONNECTOR_API_KEY is missing. Skipping CRM sync.");
      return { success: false, reason: "missing_api_key" };
    }

    const attribution = sanitizeAttribution(data.attribution);
    const firstTouch = attribution?.first;
    const lastTouch = attribution?.last ?? firstTouch;
    const sourceTags = [
      firstTouch ? `source: ${firstTouch.source}` : "",
      lastTouch && lastTouch.source !== firstTouch?.source ? `source: ${lastTouch.source}` : "",
      firstTouch?.campaign ? `campaign: ${firstTouch.campaign}` : "",
      lastTouch?.campaign && lastTouch.campaign !== firstTouch?.campaign ? `campaign: ${lastTouch.campaign}` : "",
    ];

    const [firstName, ...lastNameParts] = data.name.trim().split(" ");
    const lastName = lastNameParts.join(" ");

    const headers = {
      Authorization: `Bearer ${apiKey}`,
      Version: GHL_API_VERSION,
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    try {
      const contactPayload: Record<string, unknown> = {
        name: data.name,
        firstName: firstName || "",
        lastName: lastName || "",
        email: data.email,
        ...(data.phone ? { phone: data.phone } : {}),
        companyName: data.company,
        source: firstTouch ? `ambesh.com (${firstTouch.source} / ${firstTouch.medium})` : "ambesh.com",
        tags: ["ambesh.com", data.interest, data.serviceLabel, ...sourceTags].filter(Boolean),
        customFields: [
          {
            id: "9SrE2BqAumcvaZMeESO6", // Page source
            value: data.pageUrl,
          },
        ],
      };
      if (locationId) contactPayload.locationId = locationId;

      const contactResponse = await fetch(`${GHL_API_BASE}/contacts`, {
        method: "POST",
        headers,
        body: JSON.stringify(contactPayload),
      });

      if (!contactResponse.ok) {
        const errorText = await contactResponse.text();
        console.error("Failed to create GHL contact:", errorText);
        return { success: false, reason: "contact_create_failed" };
      }

      const contactData = await contactResponse.json();
      const contactId = contactData.contact?.id;

      if (!contactId) {
        console.warn("Contact created but no ID returned for notes.");
        return { success: true };
      }

      const submittedAtIST = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      });

      const notesText = [
        "=== Website Form Submission ===",
        `Submitted (IST): ${submittedAtIST}`,
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone ? `Phone / WhatsApp: ${data.phone}` : "",
        data.company ? `Organisation: ${data.company}` : "",
        data.interest ? `What brings them here: ${data.interest}` : "",
        data.audienceSize ? `Audience size: ${data.audienceSize}` : "",
        data.designation ? `Designation: ${data.designation}` : "",
        data.teamSize ? `Team size: ${data.teamSize}` : "",
        data.format ? `Preferred format: ${data.format}` : "",
        data.eventDate ? `Expected event date: ${data.eventDate}` : "",
        data.timeline ? `Timeline: ${data.timeline}` : "",
        data.serviceLabel ? `Came from button: ${data.serviceLabel}` : "",
        `Page source: ${data.pageUrl}`,
        data.challenge ? "\nMessage:" : "",
        data.challenge || "",
        ...describeAttribution(attribution),
      ]
        .filter(Boolean)
        .join("\n");

      const noteResponse = await fetch(`${GHL_API_BASE}/contacts/${contactId}/notes`, {
        method: "POST",
        headers,
        body: JSON.stringify({ body: notesText }),
      });

      if (!noteResponse.ok) {
        console.error("Failed to add note to GHL contact");
      }

      return { success: true };
    } catch (error) {
      console.error("Error sending data to GHL:", error);
      return { success: false, reason: "network_error" };
    }
  });
