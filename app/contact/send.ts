"use server";

import { headers } from "next/headers";
import { recipient, interests } from "@/lib/contact";

// Bound memory and burst traffic per warm instance. Vercel supplies the client IP.
const attempts = new Map<string, { until: number; count: number }>();
function limited(ip: string) {
  const now = Date.now();
  const item = attempts.get(ip);
  if (item && item.until > now) return ++item.count > 4;
  if (attempts.size >= 4096) {
    for (const [key, value] of attempts)
      if (value.until <= now) attempts.delete(key);
    if (attempts.size >= 4096) return true;
  }
  attempts.set(ip, { until: now + 60000, count: 1 });
  return false;
}

export async function sendEnquiry(data: FormData) {
  const read = (name: string) => String(data.get(name) ?? "").trim();
  const requestId = read("request_id");
  const name = read("full_name"),
    email = read("work_email"),
    company = read("company"),
    phone = read("phone"),
    interest = read("interest"),
    message = read("message");
  if (
    read("website") ||
    !/^[a-f0-9-]{36}$/i.test(requestId) ||
    !name ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email) ||
    company.length > 150 ||
    (phone && !/^(?=.*\d)[+()\d .-]{5,32}$/.test(phone)) ||
    [name, company].some((v) => /[\r\n]/.test(v)) ||
    !interests.includes(interest) ||
    !message ||
    message.length > 3000
  )
    return "invalid";
  const key = process.env.RESEND_API_KEY,
    from = process.env.CYLOO_CONTACT_FROM;
  if (!key || !from) return "unavailable";
  const h = await headers();
  if (limited(h.get("x-vercel-forwarded-for")?.split(",")[0] || "local"))
    return "limited";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": "contact/" + requestId,
        Authorization: "Bearer " + key,
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from,
        to: [recipient(interest)],
        reply_to: email,
        subject: "Cyloo enquiry — " + interest,
        text:
          [name, email, company, phone].filter(Boolean).join("\n") +
          "\n\n" +
          message,
      }),
    });
    if (response.ok && (await response.json()).id) return "accepted";
  } catch {
    /* Never log personal data or provider credentials. */
  }
  return "failed";
}
