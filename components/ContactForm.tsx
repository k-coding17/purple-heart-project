"use client";

import { useState } from "react";
import { MAX_MESSAGE_LENGTH, ROLE_OPTIONS } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const fieldLabel = "mb-1.5 block text-base font-medium text-brand";
const fieldInput =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-base text-brand placeholder:text-brand-mid focus:border-transparent focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-70";

const GENERIC_ERROR =
  "Sorry, we couldn't send your message right now. Please try again later, or email us at info@ThePurpleHeartProject.org.";

const ERROR_MESSAGES: Record<string, string> = {
  invalid_email: "Please enter a valid email address.",
  missing_message: "Please enter a message.",
  message_too_long: `Please keep your message under ${MAX_MESSAGE_LENGTH.toLocaleString("en-US")} characters.`,
};

/** "Send Us a Message" on /contact. Sends through /api/contact (Resend). */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-line bg-white p-6" role="status">
        <p className="font-semibold text-brand">Thank you. Your message has been sent.</p>
        <p className="mt-1 text-base text-brand-mid">
          We respond within 1–2 business days.
        </p>
      </div>
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });

      if (response.ok) {
        setStatus("sent");
        return;
      }

      const result = (await response.json().catch(() => ({}))) as { error?: string };
      setErrorMessage(ERROR_MESSAGES[result.error ?? ""] ?? GENERIC_ERROR);
      setStatus("error");
    } catch {
      setErrorMessage(GENERIC_ERROR);
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <fieldset disabled={sending} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-first-name" className={fieldLabel}>
              First Name
            </label>
            <input
              id="contact-first-name"
              name="firstName"
              type="text"
              autoComplete="given-name"
              maxLength={100}
              className={fieldInput}
            />
          </div>
          <div>
            <label htmlFor="contact-last-name" className={fieldLabel}>
              Last Name
            </label>
            <input
              id="contact-last-name"
              name="lastName"
              type="text"
              autoComplete="family-name"
              maxLength={100}
              className={fieldInput}
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-email" className={fieldLabel}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={254}
            className={fieldInput}
          />
        </div>
        <div>
          <label htmlFor="contact-role" className={fieldLabel}>
            I am a…
          </label>
          <select id="contact-role" name="role" className={fieldInput} defaultValue="">
            <option value="">Select one</option>
            {ROLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-message" className={fieldLabel}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={MAX_MESSAGE_LENGTH}
            className={`${fieldInput} resize-none`}
            placeholder="How can we help you?"
          />
        </div>
        {/* Honeypot for bots: hidden from people and screen readers. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      {status === "error" && (
        <p className="text-base font-semibold text-accent-dark" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-md bg-accent py-3.5 font-semibold text-white transition-colors hover:bg-accent-dark disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
