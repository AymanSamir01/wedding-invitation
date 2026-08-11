import { useState } from "react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100, "Name is too long"),
  message: z.string().trim().min(1, "Please write a message").max(2000, "Message is too long"),
});

export function MessageForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const parsed = schema.safeParse({ name, message });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check your details");
      return;
    }
    setStatus("sending");
    const { error: insertError } = await supabase.from("guest_messages").insert(parsed.data);
    if (insertError) {
      setStatus("idle");
      setError("Your message could not be sent. Please try again.");
      return;
    }
    setStatus("sent");
    setName("");
    setMessage("");
  }

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-gold/40 bg-card px-6 py-12 text-center">
        <p className="font-script text-4xl text-primary">Thank you</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Your words have reached Ayman &amp; Sagda.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-xs uppercase tracking-[0.28em] text-primary underline-offset-8 hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-sm border border-gold/40 bg-card px-6 py-8 sm:px-10 sm:py-10"
    >
      <div>
        <label
          htmlFor="name"
          className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          Your name
        </label>
        <input
          id="name"
          value={name}
          maxLength={100}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full border-b border-border bg-transparent pb-2 font-display text-lg outline-none transition-colors focus:border-gold"
          placeholder="Name"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          Your message
        </label>
        <textarea
          id="message"
          value={message}
          rows={4}
          maxLength={2000}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-2 w-full resize-none border-b border-border bg-transparent pb-2 font-display text-lg outline-none transition-colors focus:border-gold"
          placeholder="Write your wishes..."
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full border border-gold bg-primary px-8 py-3 text-[11px] uppercase tracking-[0.35em] text-primary-foreground transition-all duration-500 hover:bg-rose disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send your wishes"}
      </button>
    </form>
  );
}
