"use client";

import { useRef } from "react";
import Icon from "@/components/Icon";
import type { IconName } from "@/data/icons";

const logos: Record<string, IconName> = {
  LangChain: "langchain",
  Gemini: "googlegemini",
  Whisper: "openai",
  FAISS: "meta",
  Groq: "groq",
  FastAPI: "fastapi",
  React: "react",
  "Tailwind CSS": "tailwindcss",
  "Monaco Editor": "code",
  Django: "django",
  "Django REST Framework": "django",
  "Simple JWT": "jsonwebtokens",
  JWT: "jsonwebtokens",
  SQLite: "sqlite",
  Python: "python",
  PySide6: "qt",
  SQLAlchemy: "database",
  ReportLab: "file",
  openpyxl: "sheet",
  PyInstaller: "box",
  "REST APIs": "braces",
  Authentication: "shield",
  Render: "render",
  PostgreSQL: "postgresql",
  Cloudinary: "database",
};

/** The tools a project uses, each with its logo, on one line that scrolls by swipe, or by dragging with a mouse. */
export default function Stack({ items }: { items: string[] }) {
  const lastX = useRef(0);

  return (
    <ul
      className="stack-pills"
      aria-label="Tools used"
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return;
        lastX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        e.currentTarget.scrollLeft += lastX.current - e.clientX;
        lastX.current = e.clientX;
      }}
    >
      {items.map((s) => <li key={s}>{logos[s] && <Icon name={logos[s]} size={16} />}{s}</li>)}
    </ul>
  );
}
