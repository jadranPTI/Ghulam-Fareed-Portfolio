export type Project = {
  slug: string;
  title: string;
  kind: "AI app" | "Desktop app" | "Full-stack app" | "Backend";
  summary: string;
  description: string;
  points: string[];
  flow: string[];
  stack: string[];
  links: { label: string; href: string }[];
  year?: string;
  mockAlt: string;
  /** Short line and illustration text, for the cards that show an illustration. */
  tagline?: string;
  artAlt?: string;
};

const gh = "https://github.com/jadranPTI/";

/** Listed in priority order. Move an entry to change its place on the site. */
export const projects: Project[] = [
  {
    slug: "ai-mock-interviewer",
    title: "AI Mock Interviewer",
    kind: "AI app",
    summary: "Paste a job description, sit a timed 15-question interview, and get a scored report at the end.",
    description:
      "The app turns a job description into technical, behavioral and situational questions. Coding questions open in a real code editor, and Gemini scores every answer with written feedback.",
    points: [
      "Seven technical, four behavioral and four situational questions, five of them coding problems",
      "Two minutes per question, in fullscreen; switching tabs ends the interview",
      "The report covers scores by category, strengths, gaps and feedback on each answer",
    ],
    flow: ["Job description", "15 questions", "Timed answers", "Gemini evaluation", "Scored report"],
    stack: ["LangChain", "Gemini", "FastAPI", "React", "Monaco Editor"],
    links: [
      { label: "Interface", href: gh + "AI-Interviewer-Frontend" },
      { label: "Backend", href: gh + "AI-Interviewer-Backend" },
    ],
    year: "2026",
    mockAlt: "AI Mock Interviewer showing a coding question with a timer, and the results screen with category scores",
  },
  {
    slug: "ai-video-summarizer",
    title: "AI Video Summarizer",
    kind: "AI app",
    summary: "Paste a YouTube link, pick a language, and read the summary beside the video.",
    description:
      "The summarizer pulls a video's captions and streams a Gemini summary in the language you choose. If a video has no captions, it transcribes the audio with Whisper instead.",
    points: [
      "Falls back to Whisper speech-to-text when captions are missing",
      "Offers languages including English, Urdu, Hindi, Arabic and Punjabi",
      "Exports the finished summary as a PDF",
    ],
    flow: ["YouTube link", "Captions or Whisper", "Gemini", "Streamed summary", "PDF"],
    stack: ["LangChain", "Gemini", "Whisper", "FastAPI", "React", "Tailwind CSS"],
    links: [
      { label: "Interface", href: gh + "AI-Summarizer-Frontend" },
      { label: "Backend", href: gh + "AI-Summarizer-Backend" },
    ],
    year: "2026",
    mockAlt: "AI Summarizer on a laptop, with a video beside its written summary, and the form where the link is pasted",
  },
  {
    slug: "jarvis-rag-chatbot",
    title: "JARVIS, a RAG chatbot",
    kind: "AI app",
    summary: "Ask a question in chat and get an answer drawn from your own documents, not from the model's memory.",
    description:
      "JARVIS reads a folder of PDFs, text, CSV and Word files, indexes them, and answers questions in a mobile-style chat. When the documents don't cover something, it is instructed to say so instead of guessing.",
    points: [
      "Rewrites follow-up questions into standalone searches, so “and why?” still finds the right passage",
      "Rebuilds its index only when the source files change",
      "Keeps a separate conversation for each device and streams replies as they are written",
    ],
    flow: ["Question", "Rewrite with history", "FAISS search", "Groq LLM", "Streamed answer"],
    stack: ["LangChain", "FAISS", "Groq", "FastAPI", "React", "Tailwind CSS"],
    links: [
      { label: "Interface", href: gh + "Langchain-Chatbot-UI-RAG" },
      { label: "Backend", href: gh + "Langchain-Chatbot-Backend-RAG" },
    ],
    year: "2026",
    mockAlt: "JARVIS chat on a phone, answering a question about Heart of Darkness from an uploaded PDF",
  },
  {
    slug: "chicken-management-system",
    title: "Chicken Management System",
    kind: "Desktop app",
    summary: "An offline Windows app that tracks chicken bought from farms, supplied to customers, and money still owed.",
    description:
      "A desktop app for a chicken supply business. It records every purchase from a farm and every supply to a customer, works out the totals, and keeps the pending balances in view. All data stays on the computer, so it needs no internet.",
    points: [
      "Dashboard with today's purchases and supplies, customer count and the total pending amount",
      "Add, edit and delete records, with the total worked out from weight and rate",
      "Search and date filters, from today to last year or a custom range",
      "PDF and Excel reports, a PDF receipt for each record, and a full history for each customer",
    ],
    flow: ["Purchase from farm", "Supply to customer", "Paid and remaining", "Dashboard", "PDF or Excel report"],
    stack: ["Python", "PySide6", "SQLAlchemy", "SQLite", "ReportLab", "openpyxl", "PyInstaller"],
    links: [],
    year: "2026",
    mockAlt: "Chicken Management System on a laptop, with the dashboard totals and the form for adding a supply",
  },
  {
    slug: "jadran-meatx",
    title: "Jadran MeatX",
    kind: "Full-stack app",
    summary: "A complete halal meat store: a website for customers and an admin dashboard to run the business.",
    description:
      "Jadran MeatX is an online meat shop for Lahore. Customers browse, order and choose a delivery slot on the website. Staff manage the products, orders, users and customer messages from a separate admin dashboard. Both run on one Django REST API, which also serves the mobile app.",
    points: [
      "Store with search, categories, favorites and a cart that adjusts by weight or piece",
      "Checkout for guests or members, with a delivery fee, delivery slots and a choice of payment method",
      "Admin overview with total, pending and in-progress orders and the delivered order value",
      "Order tracking through seven statuses, from pending to delivered or cancelled",
      "Staff tools for products, categories, users and customer inquiries",
    ],
    flow: ["Browse the shop", "Cart and checkout", "Order reaches the dashboard", "Staff update the status", "Delivered"],
    stack: ["React", "Tailwind CSS", "Django", "Django REST Framework", "Simple JWT", "PostgreSQL", "Cloudinary"],
    links: [],
    year: "2026",
    mockAlt: "Jadran MeatX: the admin dashboard with recent orders on a laptop, and the customer store on a tablet and an iPhone",
  },
  {
    slug: "blog-rest-api",
    title: "Blog API",
    kind: "Backend",
    summary: "Posts, comments and likes for a blogging platform, with search and token login.",
    description:
      "A Django REST backend for a blog. Anyone can read and search posts; signing in unlocks writing, commenting and liking.",
    points: ["Search across title, description and slug", "One like per person per post, enforced in the database", "Paginated post lists and image uploads"],
    flow: ["Request", "JWT check", "Search and paginate", "JSON response"],
    stack: ["Django", "Django REST Framework", "Simple JWT", "SQLite"],
    links: [{ label: "Code", href: gh + "Blog_App" }],
    year: "2025",
    mockAlt: "An API client showing a search request to the Blog API and its JSON response",
    tagline: "Posts, comments and likes",
    artAlt: "3D illustration of a blog post, a comment bubble, a heart and a pencil",
  },
  {
    slug: "job-portal-api",
    title: "Job Portal API",
    kind: "Backend",
    summary: "One hiring backend for four kinds of user, each limited to what their role allows.",
    description:
      "A Django REST backend where recruiters post jobs, candidates apply, and trainers list their services, with an admin over all of it.",
    points: ["Separate roles for admin, recruiter, candidate and trainer", "Only the person who posted a job, or an admin, can edit it", "Email login with JWT access and refresh tokens"],
    flow: ["Login", "Role check", "Jobs and applications", "JSON response"],
    stack: ["Django", "Django REST Framework", "Simple JWT", "SQLite"],
    links: [{ label: "Code", href: gh + "My_Job_Portal" }],
    year: "2025",
    mockAlt: "A permissions table showing what each Job Portal role can do",
    tagline: "Hiring for four user roles",
    artAlt: "3D illustration of a briefcase, two resumes and a magnifying glass",
  },
  {
    slug: "learning-management-api",
    title: "Learning Management API",
    kind: "Backend",
    summary: "Instructors publish courses, students enroll, and admins see the numbers.",
    description:
      "A Django REST backend for online courses, built around three roles: instructor, student and admin.",
    points: ["Only instructors can create courses and only students can enroll", "Blocks a second enrollment in the same course", "Admin endpoint with user totals by role"],
    flow: ["Instructor", "Course", "Enrollment", "Student"],
    stack: ["Django", "Django REST Framework", "JWT", "SQLite"],
    links: [{ label: "Code", href: gh + "Learning_Management_System" }],
    year: "2025",
    mockAlt: "A data model linking users, courses and enrollments",
    tagline: "Courses and enrollments",
    artAlt: "3D illustration of a graduation cap on books beside a video lesson",
  },
  {
    slug: "task-manager-api",
    title: "Task Manager API",
    kind: "Backend",
    summary: "Tasks with categories, keyword search and a filter for what is still open.",
    description: "A Django REST backend for a to-do app, with accounts and a separate view for admins.",
    points: ["Searches several keywords at once across title, category and description", "Filters by completed or open", "Returns paginated results with page totals"],
    flow: ["Request", "Login check", "Search and filter", "Paginated JSON"],
    stack: ["Django", "Django REST Framework", "SQLite"],
    links: [{ label: "Code", href: gh + "Notepad_App" }],
    year: "2025",
    mockAlt: "An API client listing open tasks from the Task Manager API",
    tagline: "Tasks, search and filters",
    artAlt: "3D illustration of a checklist on a clipboard, a clock and category tags",
  },
  {
    slug: "notes-api",
    title: "Notes API",
    kind: "Backend",
    summary: "A small REST API for notes with due dates.",
    description: "A Django REST backend that creates, reads, updates and deletes notes, each with a title, description and due date.",
    points: ["Create, read, update and delete", "Partial updates with PATCH", "Creation and update times recorded for every note"],
    flow: ["Request", "Validate", "Save", "JSON response"],
    stack: ["Django", "Django REST Framework", "SQLite"],
    links: [{ label: "Code", href: gh + "notes_api_project" }],
    year: "2025",
    mockAlt: "The Notes API endpoints with their methods",
    tagline: "Notes with due dates",
    artAlt: "3D illustration of a notebook, a pencil and a calendar",
  },
];
