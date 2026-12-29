"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Button } from "@/components/ui/button";
export default function Page() {
  const [error, setError] = useState("");
  async function login(formData: FormData) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
      key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      setError("Supabase belum dikonfigurasi.");
      return;
    }
    const { error } = await createBrowserClient(
      url,
      key,
    ).auth.signInWithPassword({
      email: String(formData.get("email")),
      password: String(formData.get("password")),
    });
    if (error) setError("Email atau kata sandi tidak valid.");
    else location.href = "/dashboard";
  }
  return (
    <section className="container py-20">
      <form action={login} className="mx-auto grid max-w-md gap-6 border-t border-ink py-8">
        <div><p className="label">Area privat</p><h1 className="h1">Login staf</h1><p className="mt-4 text-sm text-ink/60">Masuk untuk mengelola permintaan dan informasi operasional.</p></div>
        <label className="field">
          Email
          <input name="email" type="email" required />
        </label>
        <label className="field">
          Kata sandi
          <input name="password" type="password" required />
        </label>
        {error && <p className="error">{error}</p>}
        <Button>Masuk</Button>
      </form>
    </section>
  );
}
