"use client";
import { useState, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "./ui/button";
const names = [
  "Customer relationships",
  "Business operations",
  "Connected intelligence",
];
export function Stories({ children }: { children: React.ReactNode[] }) {
  const [active, set] = useState(0);
  return (
    <div className="stories">
      <div className="switcher" role="group" aria-label="Business workflows">
        {names.map((name, index) => (
          <button
            key={name}
            aria-pressed={active === index}
            onClick={() => set(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div key={active} aria-live="polite">
        {children[active]}
      </div>
    </div>
  );
}
export function Enquiry({ product }: { product?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const subject = encodeURIComponent(
    "Cyloo " + (product || "business software") + " enquiry",
  );
  const href = "mailto:sales@cyloo.ai?subject=" + subject;
  return (
    <>
      <Button asChild>
        <a
          href={href}
          onClick={(e) => {
            if (dialog.current?.showModal) {
              e.preventDefault();
              dialog.current.showModal();
            }
          }}
        >
          Start a conversation <ArrowUpRight size={16} />
        </a>
      </Button>
      <dialog ref={dialog} aria-labelledby="enquiryTitle">
        <form
          onChange={() => {
            setDraft("");
            setError("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const [name, email, message] = ["name", "email", "message"].map(
              (n) => String(data.get(n)).trim(),
            );
            if (!name || !message) {
              setError("Please include your name and a message.");
              return;
            }
            setDraft(
              href +
                "&body=" +
                encodeURIComponent(message + "\n\n" + name + "\n" + email),
            );
          }}
        >
          <button
            type="button"
            aria-label="Close enquiry"
            className="iconbtn"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2 id="enquiryTitle">Contact Cyloo</h2>
          <p>
            Prepare a message for <a href={href}>sales@cyloo.ai</a>. You’ll send
            it from your email app.
          </p>
          <label>
            Your name
            <input name="name" autoComplete="name" maxLength={80} required />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={120}
              required
            />
          </label>
          <label>
            How can we help?
            <textarea name="message" rows={4} maxLength={500} required />
          </label>
          <div role="status">
            {error}
            {draft && <p>Your draft is ready. Nothing has been sent yet.</p>}
          </div>
          {draft ? (
            <Button asChild>
              <a href={draft}>
                Open email app <ArrowUpRight size={16} />
              </a>
            </Button>
          ) : (
            <Button type="submit">Prepare email</Button>
          )}
        </form>
      </dialog>
    </>
  );
}
