import { buildEnquiryEmail, parseEnquiryPayload } from "../../../js/contactEmail.js";
import { generateReferenceCode } from "../../../js/enquiryLogic.js";
import { SITE_CONFIG } from "../../../js/siteData.js";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Anuj Academy Website <onboarding@resend.dev>";

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return Response.json(
      { ok: false, error: "Email service is not configured yet." },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { isValid, errors, data, isSpam } = parseEnquiryPayload(body);
  const refCode = generateReferenceCode();

  // Pretend success to bots so they do not retry.
  if (isSpam) {
    return Response.json({ ok: true, refCode });
  }

  if (!isValid) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const email = buildEnquiryEmail(data, {
    from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    to: process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email,
    refCode,
  });

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(email),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`Contact form: Resend returned ${response.status}: ${detail}`);
      return Response.json(
        { ok: false, error: "We could not send your enquiry. Please try WhatsApp or call us." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Contact form: request to Resend failed", error);
    return Response.json(
      { ok: false, error: "We could not send your enquiry. Please try WhatsApp or call us." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, refCode });
}
