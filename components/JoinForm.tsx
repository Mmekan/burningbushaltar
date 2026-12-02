"use client";
import { useState, type FormEvent } from "react";

export default function JoinForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const data = await fetch("/api/join", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: f.get("name"), phone: f.get("phone"), consent: f.get("consent") === "on" }),
    })
      .then((res) => res.json())
      .catch(() => null);
    if (data?.ok) { setState("done"); setMsg("You're in. God bless you."); }
    else { setState("error"); setMsg(data?.error ?? ""); }
  }

  if (state === "done") return <p className="text-sm text-cream">{msg}</p>;

  return (
    <form onSubmit={submit} className="mt-3 space-y-2.5">
      <input name="name" required placeholder="Full name" className="w-full rounded-xl bg-white/95 px-3.5 py-3 text-[12.5px] text-[#3D1810]" />
      <input name="phone" required type="tel" placeholder="Phone number" className="w-full rounded-xl bg-white/95 px-3.5 py-3 text-[12.5px] text-[#3D1810]" />
      <label className="flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
        <input type="checkbox" name="consent" className="mt-0.5 accent-fire-1" />
        By joining you agree to receive prayer updates. Reply STOP any time.
      </label>
      <button disabled={state === "sending"} className="w-full rounded-xl bg-fire py-3 text-[13px] font-bold text-ink-900">
        {state === "sending" ? "Joining…" : "JOIN"}
      </button>
      {state === "error" && <p className="text-[11px] text-fire-1">{msg}</p>}
    </form>
  );
}
