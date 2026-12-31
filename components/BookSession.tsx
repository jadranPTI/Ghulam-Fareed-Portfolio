"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const never = () => () => {};
const today = () => new Date().toDateString();

/** The page is prerendered, so the date is filled in by the visitor's browser. */
export default function BookSession() {
  const day = useSyncExternalStore(never, today, () => "");
  const date = day ? new Date(day) : null;
  const part = (o: Intl.DateTimeFormatOptions) => (date ? date.toLocaleDateString("en-GB", o) : "\u00a0");
  const text = "Hi Fareed, I'd like to book a 45-minute session. Which day and time suit you?";

  return (
    <div className="book">
      <div className="book-date">
        <p className="book-month">{part({ month: "long" })}</p>
        <p className="book-day">{part({ day: "numeric" })}</p>
        <p className="meta">{part({ weekday: "long" })}</p>
      </div>
      <a className="btn btn-fill" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`}>
        Book a 45-minute session
      </a>
    </div>
  );
}
