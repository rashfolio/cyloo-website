"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { recipient, interests } from "@/lib/contact";
import { sendEnquiry } from "./send";
import s from "./contact.module.css";

const feedback = {
  pending: "Sending enquiry…",
  accepted: "Thank you. Your enquiry was accepted for sending.",
  invalid: "Check the highlighted fields before continuing.",
  limited: "Too many attempts. Please wait a minute or email us directly.",
  failed: "We couldn’t confirm submission. Try again or email us directly.",
  unavailable:
    "Nothing has been sent. Review and send the draft from your email app.",
  idle: "",
};
const fields = [
  {
    name: "full_name",
    label: "Full name",
    placeholder: "Your full name",
    autoComplete: "name",
    maxLength: 100,
    required: true,
  },
  {
    name: "work_email",
    label: "Work email",
    placeholder: "you@company.com",
    type: "email",
    autoComplete: "email",
    pattern: ".+@.+[.].+",
    maxLength: 254,
    required: true,
  },
  {
    name: "company",
    label: "Company",
    placeholder: "Company name",
    autoComplete: "organization",
    maxLength: 150,
    required: false,
  },
  {
    name: "phone",
    label: "Phone number",
    placeholder: "Your contact number",
    type: "tel",
    autoComplete: "tel",
    pattern: String.raw`(?=.*\d)[+\(\)\d .\-]{5,32}`,
    maxLength: 32,
    required: false,
  },
];
const hints: Record<string, string> = {
  full_name: "Enter your full name.",
  work_email: "Enter an email such as you@company.com.",
  interest: "Select a topic.",
  phone: "Use 5–32 characters with digits, spaces, +, parentheses or hyphens.",
  message: "Tell us a little about your enquiry.",
};

export function ContactForm({
  enabled,
  demo = false,
}: {
  enabled: boolean;
  demo?: boolean;
}) {
  const [status, setStatus] = useState<keyof typeof feedback>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [link, setLink] = useState("");
  const request = useRef("");
  const pending = status === "pending";
  const disabled = pending || status === "accepted" || status === "unavailable";
  function attributes(name: string) {
    return {
      "aria-invalid": errors.includes(name),
      "aria-describedby": errors.includes(name) ? name + "-error" : undefined,
    };
  }
  function error(name: string) {
    return (
      errors.includes(name) && <small id={name + "-error"}>{hints[name]}</small>
    );
  }

  return (
    <form
      className={s.form}
      aria-label={demo ? "Request an E-Invoicing demo" : "Contact Cyloo"}
      method="post"
      noValidate
      onInput={(event) => {
        if (pending) return;
        request.current = "";
        const name = (event.target as HTMLInputElement).name;
        setErrors((old) => old.filter((field) => field !== name));
        setStatus("idle");
        setLink("");
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        if (disabled) return;
        const form = event.currentTarget;
        const invalid = Array.from(
          form.querySelectorAll<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
          >("input,textarea,select"),
        ).filter(
          (field) =>
            !field.validity.valid || (field.required && !field.value.trim()),
        );
        setErrors(invalid.map((field) => field.name));
        const data = new FormData(form);
        if (invalid.length || data.get("website")) {
          invalid[0]?.focus();
          return setStatus("invalid");
        }
        const topic = String(data.get("interest"));
        if (demo)
          data.set(
            "message",
            "UAE E-Invoicing demo · Current invoicing system — " +
              (data.get("system") || "Unspecified") +
              "\n" +
              data.get("message"),
          );
        const mail = "mailto:" + recipient(topic);
        setLink(mail);
        setStatus("pending");
        try {
          if (enabled) {
            request.current ||= crypto.randomUUID();
            data.set("request_id", request.current);
          }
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
            setLink(
              mail +
                "?subject=" +
                encodeURIComponent("Cyloo enquiry — " + topic) +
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
      <h2>{demo ? "Request a walkthrough" : "Start a conversation."}</h2>
      <p>Tell us a little about what you have in mind.</p>
      <fieldset disabled={pending}>
        {fields.map(({ label, ...props }) => (
          <div key={props.name}>
            <label htmlFor={props.name}>
              {label}
              {!props.required && <span> (optional)</span>}
            </label>
            <input id={props.name} {...props} {...attributes(props.name)} />
            {error(props.name)}
          </div>
        ))}
        {demo ? (
          <div className={s.full}>
            <input type="hidden" name="interest" value="E-Invoicing" />
            <label htmlFor="system">
              Current invoicing system <span>(optional)</span>
            </label>
            <input
              name="system"
              id="system"
              maxLength={100}
              placeholder="ERP, spreadsheet or accounting software"
            />
          </div>
        ) : (
          <div className={s.full}>
            <label htmlFor="interest">I&apos;m interested in</label>
            <div className={s.select}>
              <select
                id="interest"
                name="interest"
                defaultValue=""
                required
                {...attributes("interest")}
              >
                <option value="" disabled>
                  Select a topic
                </option>
                {interests.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
            </div>
            {error("interest")}
          </div>
        )}
        <div className={s.full}>
          <label htmlFor="message">
            {demo ? "Business requirements" : "How can we help?"}
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Tell us about your requirements..."
            maxLength={demo ? 2800 : 3000}
            required
            {...attributes("message")}
          />
          {error("message")}
        </div>
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
      </fieldset>
      <div className={s.submit}>
        <Button type="submit" disabled={disabled}>
          {pending ? "Sending…" : enabled ? "Send enquiry" : "Prepare email"}
          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <p>Your information will only be used to respond to your enquiry.</p>
      </div>
      {!enabled && status === "idle" && (
        <p className={s.note}>
          Prepare a draft here, then send it from your email app.
        </p>
      )}
      <div role="status">
        {feedback[status]}{" "}
        {status === "unavailable" && <a href={link}>Open email app</a>}
        {["limited", "failed"].includes(status) && (
          <a href={link}>{link.slice(7)}</a>
        )}
      </div>
    </form>
  );
}
