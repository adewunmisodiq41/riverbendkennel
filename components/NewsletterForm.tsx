"use client";

import { useId, useState } from "react";

export default function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (!res.ok) throw new Error("failed");
      setSentTo(email);
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="text-lg text-on-dark-accent">
        You’re on the list. The next email goes to {sentTo}.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-paper">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          // paper/60 border on ink: 6.09:1
          className="min-h-11 w-full border border-paper/60 bg-transparent px-4 py-3 text-base text-paper placeholder:text-paper/60 transition-colors duration-150 hover:border-paper focus:border-paper"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          // ink on pale sage: 9.98:1
          className="inline-flex min-h-11 min-w-[9.5rem] items-center justify-center whitespace-nowrap bg-on-dark-accent px-6 py-3 font-bold text-ink transition-colors duration-200 hover:bg-paper active:translate-y-px disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "Signing up…" : "Get litter news"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm font-bold text-red-300">
          That didn’t go through. Check the address and try again.
        </p>
      )}
    </form>
  );
}
