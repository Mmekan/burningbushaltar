"use client";
import { useState } from "react";

export default function Requests() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const res = await fetch("/api/requests", {
      method: "POST",
      body: JSON.stringify({ name: f.get("name"), subject: f.get("subject"), message: f.get("message") }),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) { setSent(true); (e.currentTarget as HTMLFormElement).reset(); }
    else alert("Submission failed — please try again.");
  }

  return (
    <main className="mx-auto max-w-md px-4 pt-10">
      <h1 className="text-center font-display text-3xl font-bold text-white">Testimonies & Prayer Requests</h1>
      <p className="mt-3 text-center text-sm text-muted">
        Share what God has done or submit a prayer request. We stand in faith with you.
      </p>

      {sent ? (
        <p className="mt-8 rounded-3xl glass p-6 text-center text-sm text-white">
          Thank you! Your submission has been received. 🙏
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input name="name" required placeholder="Your Name"
            className="w-full rounded-xl border border-white/15 bg-white/90 px-4 py-3 text-sm text-ink-900" />

          <div className="flex justify-center gap-2">
            {[["Prayer Request", "prayer"], ["Testimony", "testimony"]].map(([value, id]) => (
              <label key={id} htmlFor={id}
                className="cursor-pointer rounded-full border border-white/60 px-5 py-2.5 text-sm text-white has-[:checked]:bg-white has-[:checked]:text-ink-900">
                <input type="radio" id={id} name="subject" value={value} required className="sr-only" />
                {value}
              </label>
            ))}
          </div>

          <textarea name="message" rows={5} required placeholder="Write your message here…"
            className="w-full rounded-xl border border-white/15 bg-white/90 px-4 py-3 text-sm text-ink-900" />

          <button type="submit" disabled={busy}
            className="w-full rounded-xl bg-fire py-3.5 text-sm font-bold text-white disabled:opacity-60">
            {busy ? "Sending…" : "Submit"}
          </button>
        </form>
      )}
    </main>
  );
}