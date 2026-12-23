"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("Saving…");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    setStatus(data.ok ? "You are on the VIP list." : data.error || "Could not save.");
    if (data.ok) setEmail("");
  }

  return (
    <footer className="mt-20 border-t border-white/10 bg-[#120c10]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl text-[#e8d5b5]">Velvet & Vow</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#f6efe6]/70">
            Editorial lingerie for nights that linger. Discreet packaging on every order.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-[#f6efe6]/75">
          <Link href="/shop/bras">Bras</Link>
          <Link href="/shop/panties">Panties</Link>
          <Link href="/shop/sets">Matching Sets</Link>
          <Link href="/size-guide">Fit & Size Guide</Link>
          <Link href="/admin">Store overview</Link>
        </div>
        <form onSubmit={onSubmit} className="grid gap-3">
          <p className="text-xs tracking-[0.2em] uppercase text-[#c6a46a]">VIP Drop List</p>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            className="rounded-md border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none"
          />
          <button className="rounded-md bg-[#9b1c2e] px-4 py-2 text-xs tracking-[0.18em] uppercase">
            Join
          </button>
          {status ? <p className="text-xs text-[#e8d5b5]">{status}</p> : null}
        </form>
      </div>
    </footer>
  );
}
