"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions";
import type { ContactState } from "@/lib/contact";

const initial: ContactState = { status: "idle" };

const field =
  "w-full rounded-xl border border-line bg-cream/60 px-4 py-2.5 text-base text-fg placeholder:text-fg-3 transition-colors hover:border-fg-3 focus:border-accent focus:outline-none aria-[invalid=true]:border-cocoa";

function Err({ id, msgs }: { id: string; msgs?: string[] }) {
  if (!msgs?.length) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-cocoa">
      {msgs[0]}
    </p>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const fe = state.fieldErrors ?? {};

  if (state.status === "ok") {
    return (
      <p role="status" className="text-2xl font-bold leading-tight tracking-tight text-fg">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold leading-none">Name</label>
          <input id="name" name="name" autoComplete="name" required className={field}
            aria-invalid={!!fe.name} aria-describedby={fe.name ? "name-err" : undefined} />
          <Err id="name-err" msgs={fe.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-semibold leading-none">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={field}
            aria-invalid={!!fe.email} aria-describedby={fe.email ? "email-err" : undefined} />
          <Err id="email-err" msgs={fe.email} />
        </div>
      </div>
      <div>
        <label htmlFor="topic" className="mb-2 block font-semibold leading-none">What’s it about</label>
        <select id="topic" name="topic" defaultValue="team" className={`${field} [&>option]:bg-raised`}>
          <option value="team">Team coordination</option>
          <option value="event">An event</option>
          <option value="broadcast">Observing or replays</option>
          <option value="localization">Translation</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block font-semibold leading-none">Message</label>
        <textarea id="message" name="message" rows={3} required className={field}
          aria-invalid={!!fe.message} aria-describedby={fe.message ? "message-err" : undefined} />
        <Err id="message-err" msgs={fe.message} />
      </div>
      {/* Honeypot: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending}
          className="rounded-full bg-espresso px-7 py-3 text-base font-semibold text-cream transition-[background-color,transform] hover:bg-cocoa active:scale-[0.98] disabled:opacity-60">
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm text-cocoa">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
