import Link from "next/link";
import JoinForm from "@/components/JoinForm";

export default function Prayers() {
  return (
    <main className="px-4 pt-6">
      <p className="mb-1 text-[9px] uppercase tracking-[0.26em] text-muted">🙏 Ablaze Prayers</p>
      <h1 className="font-display text-3xl text-white">Join Ablaze Prayers</h1>
      <section className="mt-5 rounded-3xl glass p-5">
        <p className="text-[12.5px] leading-relaxed text-muted">
          Indulge your spirit man with strong points that reach God's ear, and align you with season and God's timing.
        </p>
        <JoinForm />
      </section>
      <Link
        href="/archive"
        className="mt-4 inline-block rounded-full bg-cream px-4 py-3 text-[12.5px] font-bold text-ink-900"
      >
        Open Prayer Archive ›
      </Link>
    </main>
  );
}
