"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { emails, interests } from "@/lib/contact";
import { sendEnquiry } from "./send";
import s from "./contact.module.css";

const feedback = {
  pending: "Sending enquiry…",
  accepted:
    "Your enquiry was accepted for sending. Thank you for contacting Cyloo.",
  invalid: "Check your name, email, phone number and message, then try again.",
  limited: "Too many attempts. Please wait a minute or email us directly.",
  failed:
    "We couldn’t confirm submission. Please contact us by email or WhatsApp.",
  unavailable:
    "Nothing has been sent. Open your draft and send it from your email app.",
  idle: "",
};
export function ContactForm({ enabled }: { enabled: boolean }) {
  const [status, setStatus] = useState<keyof typeof feedback>("idle");
  const [draft, setDraft] = useState("");
  return (
    <form
      method="post"
      className={s.form}
      aria-label="Contact Cyloo"
      onInput={() => {
        if (status !== "pending") setStatus("idle");
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        if (
          !String(data.get("message")).trim() ||
          !String(data.get("full_name")).trim() ||
          data.get("website")
        )
          return setStatus("invalid");
        setStatus("pending");
        try {
          const result = enabled ? await sendEnquiry(data) : "unavailable";
          if (result === "accepted") form.reset();
          if (result === "unavailable") {
            const body = [
              "message",
              "full_name",
              "work_email",
              "company",
              "phone",
            ]
              .map((k) => data.get(k))
              .filter(Boolean)
              .join("\n");
            setDraft(
              "mailto:" +
                emails.general +
                "?subject=" +
                encodeURIComponent("Cyloo enquiry — " + data.get("interest")) +
                "&body=" +
                encodeURIComponent(body),
            );
          }
          setStatus(result);
        } catch {
          setStatus("failed");
        }
      }}
    >
      <fieldset disabled={status === "pending"}>
        <label>
          Full name
          <input
            name="full_name"
            autoComplete="name"
            maxLength={100}
            required
          />
        </label>
        <label>
          Work email
          <input
            name="work_email"
            type="email"
            autoComplete="email"
            pattern=".+@.+[.].+"
            maxLength={254}
            required
          />
        </label>
        <label>
          Company name <span>(optional)</span>
          <input name="company" autoComplete="organization" maxLength={150} />
        </label>
        <label>
          Phone number <span>(optional)</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern={String.raw`(?=.*\d)[+\(\)\d .\-]{5,32}`}
            title="Use 5 to 32 characters including digits, spaces, +, parentheses or hyphens."
            maxLength={32}
          />
        </label>
        <label className={s.full}>
          How can we help?
          <select name="interest" defaultValue="" required>
            <option value="" disabled>
              Select a topic
            </option>
            {interests.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label className={s.full}>
          Tell us more
          <textarea name="message" rows={5} maxLength={3000} required />
        </label>
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
        <div className={s.full}>
          <p>Your information will only be used to respond to your enquiry.</p>
          {!enabled && (
            <p>
              Online delivery is unavailable. Prepare a draft here, then send it
              from your email app.
            </p>
          )}
          <Button type="submit">
            {status === "pending"
              ? "Sending…"
              : enabled
                ? "Send enquiry"
                : "Prepare email"}
            <ArrowUpRight size={17} />
          </Button>
          <div role="status">
            {feedback[status]}{" "}
            {status === "unavailable" && <a href={draft}>Open email app</a>}
            {["limited", "failed"].includes(status) && (
              <a href={"mailto:" + emails.general}>{emails.general}</a>
            )}
          </div>
        </div>
      </fieldset>
    </form>
  );
}
