"use client";

import { useState } from "react";
import { Field, inputClass, submitClass } from "@/components/Field";

export default function WaitlistForm({ litterId, compact = false }: { litterId?: string; compact?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, litterId })
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="text-text">
        You’re on the list. We’ll email {form.email} when there’s news.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-5"}>
      <div className="grid gap-4 sm:grid-cols-2">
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
      {!compact && (
        <>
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
          <Field label="Anything we should know" optional>
            {(id) => (
              <textarea
                id={id}
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className={inputClass}
              />
            )}
          </Field>
        </>
      )}
      <button type="submit" disabled={status === "sending"} className={submitClass}>
        {status === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-red-700">
          You weren’t added. Check your connection and try again; your details are still here.
        </p>
      )}
    </form>
  );
}

