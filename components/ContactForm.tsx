"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "failed";

/** Sends the message to Fareed's email through Web3Forms. */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", site.formKey);
    data.append("subject", `Portfolio message from ${data.get("name")}`);
    data.append("from_name", "Portfolio website");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const { success } = await res.json();
      if (!res.ok || !success) throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-pair">
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Message<textarea name="message" rows={4} required /></label>
      {/* Hidden from people. Bots tick it, and Web3Forms drops the message. */}
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      <div className="form-end">
        <p role="status" className={status}>
          {status === "sent" && "Message sent. I’ll reply by email."}
          {status === "failed" && <>Your message wasn’t sent. Try again, or <a href={`mailto:${site.email}`}>email me</a>.</>}
        </p>
        <button className="btn btn-fill" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send a message"}
        </button>
      </div>
    </form>
  );
}
