"use client";
import { FormEvent, useState } from "react";

// Opens the visitor's email app with the message pre-filled (no backend needed).
// To send from the site itself, swap onSubmit for a Formspree/Resend endpoint.
export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const from = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(from) || message.length < 10) return setStatus("error");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }
  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6" noValidate>
      <div><label htmlFor="name" className="mb-1 block text-sm">Name</label><input id="name" name="name" autoComplete="name" className="field" required /></div>
      <div><label htmlFor="email" className="mb-1 block text-sm">Email</label><input id="email" name="email" type="email" autoComplete="email" className="field" required /></div>
      <div><label htmlFor="message" className="mb-1 block text-sm">Message</label><textarea id="message" name="message" rows={5} className="field" required /></div>
      <button type="submit" className="btn-primary w-full">Send message</button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted">
        {status === "error" && "Please add your name, a valid email, and a message of at least 10 characters."}
        {status === "sent" && "Your email app should open with the message ready to send."}
      </p>
    </form>
  );
}
