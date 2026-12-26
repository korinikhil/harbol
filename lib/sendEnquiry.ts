import type { Enquiry } from "./enquirySchema";

// Harbor & Vale is fictional and has no inbox. When the three variables are
// set, enquiries are emailed to a test inbox through Resend. Without them the
// enquiry is validated and confirmed but goes nowhere, which NOTES.md states.
export async function sendEnquiry(enquiry: Enquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_ADDRESS;
  const to = process.env.ENQUIRY_TO_ADDRESS;
  if (!apiKey || !from || !to) {
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: enquiry.email,
      subject: `Refit enquiry from ${enquiry.name.replace(/\s+/g, " ")}`,
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Boat length: ${enquiry.boatLength} ft`,
        `Preferred start month: ${enquiry.startMonth}`,
      ].join("\n"),
    }),
  });
  if (!response.ok) {
    throw new Error(`Email service answered ${response.status}`);
  }
}
