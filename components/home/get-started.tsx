"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { allServices, clientTypes } from "@/content/home";
import { site } from "@/content/site";

const field = "mt-2 w-full rounded-control border border-[#c9cddb] bg-white px-4 py-3 text-base outline-offset-0 focus:border-violet";

function listOf(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Writes an enquiry the visitor sends themselves. Swap for a server-backed form when email is connected. */
export function GetStarted() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const output = useRef<HTMLParagraphElement>(null);

  const intro = [name.trim() && `My name is ${name.trim()}.`, type && `I am enquiring as: ${type.toLowerCase()}.`].filter(Boolean).join(" ");
  const message = [`Hello ${site.name},`, intro, `I would like to know more about ${picked.length ? listOf(picked) : "your services"}.`, note.trim()].filter(Boolean).join("\n\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(`Copied. Now paste it into a message to ${site.instagram.handle}.`);
    } catch {
      if (output.current) window.getSelection()?.selectAllChildren(output.current);
      setStatus("Your browser blocked copying. The message is selected, so you can copy it yourself.");
    }
  }

  return (
    <section id="contact" className="section">
      <Container>
        <SectionHeading title="Tell us what you are releasing" text="Answer a few questions and we will write the message for you. Copy it and send it to us on Instagram." />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <form className="grid gap-7" onSubmit={(e) => e.preventDefault()} onChange={() => setStatus("")}>
            <div className="grid gap-7 sm:grid-cols-2">
              <label className="font-semibold">
                Your name or label
                <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={`${field} font-normal`} />
              </label>
              <label className="font-semibold">
                You are
                <select id="type" value={type} onChange={(e) => setType(e.target.value)} className={`${field} h-[50px] font-normal`}>
                  <option value="">Choose one</option>
                  {clientTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
            </div>
            <fieldset>
              <legend className="font-semibold">What do you need?</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {allServices.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="checkbox" className="peer sr-only" checked={picked.includes(s)} onChange={(e) => setPicked(e.target.checked ? allServices.filter((x) => x === s || picked.includes(x)) : picked.filter((x) => x !== s))} />
                    <span className="inline-flex min-h-11 items-center rounded-full border border-[#c9cddb] bg-white px-4 text-[15px] font-medium transition-colors select-none peer-checked:border-violet peer-checked:bg-violet peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-azure hover:border-violet">
                      {s}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="font-semibold">
              Anything else we should know
              <textarea id="note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} className={`${field} resize-y font-normal`} />
            </label>
          </form>
          <div className="rounded-panel bg-night p-6 text-white sm:p-8 lg:sticky lg:top-24">
            <h3 className="text-2xl">Your message</h3>
            <p ref={output} className="mt-5 rounded-2xl bg-night-raised p-5 [overflow-wrap:anywhere] whitespace-pre-wrap">{message}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={copy}>
                <Copy size={17} aria-hidden /> Copy message
              </Button>
              <ButtonLink href={site.instagram.url} variant="light">
                Open Instagram <ArrowUpRight size={17} aria-hidden />
              </ButtonLink>
            </div>
            <p role="status" className="mt-5 min-h-12 text-[15px] text-night-muted">{status || "Nothing is sent from this page."}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
