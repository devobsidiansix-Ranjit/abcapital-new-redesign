"use client";

import { useState, type FormEvent } from "react";
import { contact, WHATSAPP_LINK } from "@/content/site";
import { RibbonStill } from "./Ribbon";

const field =
  "mt-2 block h-[52px] w-full rounded-[6px] border border-rule bg-char-2 px-4 text-[17px] text-white placeholder:text-white/35 transition-colors duration-150 focus:border-copper focus:outline-none";

const places = ["Dubai mainland", "A free zone", "Offshore", "Not sure yet"];
const visaCounts = ["No visa", "1 visa", "2 visas", "3 visas", "4 or more"];

/** Four questions, then where to send the cost. Posts to /api/lead. */
export function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { website, ...fields } = data;
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form: "home-cost", page: window.location.href, fields, website }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try WhatsApp.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp.");
      setState("error");
    }
  }

  return (
    <section id="contact" className="sec relative isolate scroll-mt-16 overflow-hidden bg-char text-white" aria-labelledby="contact-title">
      <RibbonStill faint className="pointer-events-none absolute -right-[20%] top-[8%] -z-10 w-[110%] max-w-none lg:-right-[10%] lg:w-[80%]" />

      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <p className="t-eyebrow text-sand">Contact</p>
          <h2 id="contact-title" className="t-h2 mt-4 max-w-[12ch]">Get the full cost of your setup</h2>
          <p className="t-body mt-6 text-sand">Answer four questions. The quote comes back with the authority fee and our fee on separate lines.</p>
          <ul className="mt-10 grid gap-2 border-t border-rule pt-6 text-[17px]">
            <li>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-3 hover:text-copper">
                <span className="w-24 text-sand">WhatsApp</span>
                <span className="tnum">{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-3 hover:text-copper">
                <span className="w-24 text-sand">Email</span>
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {state === "sent" ? (
            <div role="status" className="border border-rule p-8">
              <p className="t-h3">Thank you. We have your details.</p>
              <p className="t-body mt-4 text-sand">An adviser will send your cost shortly. For a faster reply, message us on WhatsApp.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-6" noValidate={false}>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div>
                <label htmlFor="c-activity" className="text-[15px] text-sand">1. What will the business do?</label>
                <input id="c-activity" name="activity" required placeholder="For example, general trading" className={field} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-place" className="text-[15px] text-sand">2. Emirate or free zone</label>
                  <select id="c-place" name="jurisdiction" required defaultValue="" className={field}>
                    <option value="" disabled>Choose one</option>
                    {places.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-visas" className="text-[15px] text-sand">3. How many visas?</label>
                  <select id="c-visas" name="visas" required defaultValue="" className={field}>
                    <option value="" disabled>Choose one</option>
                    {visaCounts.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-phone" className="text-[15px] text-sand">4. Phone or WhatsApp</label>
                <input id="c-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+971" className={field} />
              </div>
              <fieldset className="grid gap-6 border-t border-rule pt-6 sm:grid-cols-2">
                <legend className="sr-only">Where should we send it?</legend>
                <div>
                  <label htmlFor="c-name" className="text-[15px] text-sand">Your name</label>
                  <input id="c-name" name="name" required autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="c-email" className="text-[15px] text-sand">Email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
                </div>
              </fieldset>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button type="submit" disabled={state === "sending"} className="b-copper disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Send me the cost"}
                </button>
                <p aria-live="polite" className="text-[15px] text-copper">{state === "error" ? error : ""}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
