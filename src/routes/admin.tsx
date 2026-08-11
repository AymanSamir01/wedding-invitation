import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Private Dashboard — Ayman & Sagda" },
      { name: "description", content: "Private dashboard for visits and guest messages." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Private Dashboard — Ayman & Sagda" },
      { property: "og:description", content: "Private dashboard for visits and guest messages." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

type Message = { id: string; name: string; message: string; created_at: string };

function Admin() {
  const [session, setSession] = useState<unknown>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    void (async () => {
      const [{ data: msgs }, { count }] = await Promise.all([
        supabase
          .from("guest_messages")
          .select("id,name,message,created_at")
          .order("created_at", { ascending: false }),
        supabase.from("site_visits").select("*", { count: "exact", head: true }),
      ]);
      setMessages((msgs as Message[]) ?? []);
      setVisits(count ?? 0);
    })();
  }, [session]);

  async function handleAuth(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setAuthError(null);
    const fn =
      mode === "signin"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
    const { error } = await fn;
    if (error) setAuthError(error.message);
    setBusy(false);
  }

  if (!ready) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <form
          onSubmit={handleAuth}
          className="w-full max-w-sm space-y-6 border border-gold/40 bg-card px-8 py-10"
        >
          <div className="text-center">
            <p className="font-script text-3xl gold-text">Ayman &amp; Sagda</p>
            <h1 className="mt-2 text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
              Private dashboard
            </h1>
          </div>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full border-b border-border bg-transparent pb-2 outline-none focus:border-gold"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full border-b border-border bg-transparent pb-2 outline-none focus:border-gold"
          />
          {authError && <p className="text-sm text-destructive">{authError}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-primary px-6 py-3 text-[11px] uppercase tracking-[0.35em] text-primary-foreground disabled:opacity-60"
          >
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
          {/* <button
            type="button"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="w-full text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
          >
            {mode === "signin" ? "Create the owner account" : "Back to sign in"}
          </button> */}
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-script text-3xl gold-text">Ayman &amp; Sagda</p>
          <h1 className="mt-1 text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            Private dashboard
          </h1>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="border border-gold px-6 py-2 text-[11px] uppercase tracking-[0.3em] text-primary"
        >
          Sign out
        </button>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="border border-gold/40 bg-card px-8 py-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Visits</p>
          <p className="mt-2 font-display text-5xl font-light">{visits}</p>
        </div>
        <div className="border border-gold/40 bg-card px-8 py-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Messages</p>
          <p className="mt-2 font-display text-5xl font-light">{messages.length}</p>
        </div>
      </div>

      <h2 className="mt-14 font-display text-2xl font-light">Guest messages</h2>
      <div className="mt-6 space-y-4">
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground">No messages yet.</p>
        )}
        {messages.map((m) => (
          <article key={m.id} className="border border-border bg-card px-6 py-5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-xl">{m.name}</p>
              <time className="text-xs text-muted-foreground">
                {new Date(m.created_at).toLocaleString()}
              </time>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
              {m.message}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}