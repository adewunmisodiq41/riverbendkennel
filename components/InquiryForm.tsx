"use client";

import { useState } from "react";
import { Field, inputClass, submitClass } from "@/components/Field";

export default function InquiryForm({
  type,
  dogId,
  studId,
  subjectLabel
}: {
  type: "DOG" | "STUD" | "BREEDING" | "GENERAL";
  dogId?: string;
  studId?: string;
  subjectLabel: string;
}) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type, dogId, studId })
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="bg-surface p-6 text-text">
        Thanks, {form.name.split(" ")[0] || "there"}. We’ve got your message about {subjectLabel} and will
        reply within two days.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name">
          {(id) => (
            <input
              id={id}
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className={inputClass}
            />
          )}
        </Field>
        <Field label="Email">
          {(id) => (
            <input
              id={id}
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className={inputClass}
            />
          )}
        </Field>
      </div>
      <Field label="Phone" optional>
        {(id) => (
          <input
            id={id}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            className={inputClass}
          />
        )}
      </Field>
      <Field label="Message">
        {(id) => (
          <textarea
            id={id}
            required
            rows={5}
            placeholder={`I’m interested in ${subjectLabel}…`}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className={inputClass}
          />
        )}
      </Field>
      <button type="submit" disabled={status === "sending"} className={submitClass}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-red-700">
          Your message didn’t send. Check your connection and try again; what you typed is still here.
        </p>
      )}
    </form>
  );
}

