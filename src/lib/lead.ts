import { emailEnquiry } from "./enquiry-email";
import { submitLeadToGHL } from "./ghl";

type Input = Parameters<typeof submitLeadToGHL>[0];

/** Sends a form to the inbox and the CRM. It succeeds if either one accepts it. */
export async function submitLead(input: Input): Promise<{ success: boolean }> {
  const [emailed, crm] = await Promise.all([
    emailEnquiry(input.data),
    submitLeadToGHL(input).then((r) => !!r?.success, () => false),
  ]);
  return { success: emailed || crm };
}
