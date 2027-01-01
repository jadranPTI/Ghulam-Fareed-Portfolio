export type Project = {
  slug: string;
  title: string;
  searchTitle: string;
  kind: "AI app" | "Desktop app" | "Full-stack app" | "Backend";
  summary: string;
  description: string;
  implementation: string;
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
    searchTitle: "AI Mock Interview App with Scored Feedback",
    kind: "AI app",
    summary: "An AI mock interview app that turns a job description into 15 timed questions and scores the answers with Gemini-generated feedback.",
    description:
      "This AI mock interview app uses LangChain and Gemini to turn a job description into technical, behavioral, and situational questions. It runs a timed interview in React, opens coding questions in an editor, and delivers scored feedback through a FastAPI backend.",
    implementation: "The React frontend manages the timed interview and gives candidates a Monaco editor for coding questions. The FastAPI backend uses Gemini for question generation and answer evaluation. The final report groups scores and written feedback so candidates can see which topics to practise next.",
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
    searchTitle: "Multilingual YouTube Video Summarizer",
    kind: "AI app",
    summary: "A multilingual YouTube video summarizer that uses Gemini to summarize captions and Whisper to transcribe videos without captions.",
    description:
      "This multilingual YouTube summarizer pulls a video's captions and streams a Gemini summary in the selected language. The FastAPI backend uses Whisper to transcribe videos without captions, and the React interface shows the summary beside the video.",
    implementation: "The processing flow starts with the YouTube caption track when one is available. Otherwise, Whisper supplies a transcript from the audio. Both paths pass text to the same Gemini summarization step, so the language selector and PDF export work with either input.",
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
    searchTitle: "JARVIS RAG Chatbot for PDFs & Documents",
    kind: "AI app",
    summary: "A RAG chatbot for PDFs, Word files, and CSVs that uses LangChain, FAISS vector search, and Groq to answer questions from your documents.",
    description:
      "JARVIS is a document Q&A chatbot that indexes PDFs, Word files, CSVs, and text files. LangChain and FAISS retrieve relevant passages before a Groq model answers, with instructions to flag questions the source documents cannot answer.",
    implementation: "The retrieval-augmented generation pipeline separates document indexing from chat. It updates the FAISS index when the source files change. During a conversation, LangChain uses the history to rewrite follow-up questions into standalone searches before FastAPI streams the generated answer back to React.",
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
    searchTitle: "Chicken Management System for Poultry Supply",
    kind: "Desktop app",
    summary: "Offline poultry management software for Windows that tracks farm purchases, customer supplies, and pending payments, with PDF and Excel reports.",
    description:
      "A desktop app for a chicken supply business. It records every purchase from a farm and every supply to a customer, works out the totals, and keeps the pending balances in view. All data stays on the computer, so it needs no internet.",
    implementation: "The Windows desktop app combines a PySide6 interface with a local SQLite database accessed through SQLAlchemy. Weight, rates, receipts, and outstanding payments stay tied to the underlying records. ReportLab and openpyxl export PDFs and Excel files even when the workstation is offline.",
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
    searchTitle: "Jadran MeatX | React & Django E-commerce",
    kind: "Full-stack app",
    summary: "A React and Django e-commerce project for a halal meat store, with customer checkout, delivery scheduling, and an order management dashboard.",
    description:
      "Jadran MeatX is a React and Django e-commerce project for a halal meat shop in Lahore. Customers browse, order, and choose a delivery slot. Staff manage products, orders, users, and messages through a separate dashboard. A shared Django REST API also serves the mobile app.",
    implementation: "A Django REST Framework API and PostgreSQL database support the React storefront, staff dashboard, and mobile app. The customer flow handles products sold by weight or by piece, guest or member checkout, and delivery scheduling. Staff use the dashboard to manage the same orders through their delivery statuses.",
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
    searchTitle: "Django REST Blog API with JWT Authentication",
    kind: "Backend",
    summary: "A Django REST Framework blog API with JWT authentication, post search, pagination, image uploads, comments, and likes.",
    description:
      "A Django REST backend for a blog. Anyone can read and search posts; signing in unlocks writing, commenting and liking.",
    implementation: "Public endpoints expose searchable, paginated posts. Simple JWT authenticates writing and engagement actions. A database constraint enforces one like per reader per post, so the limit also applies to requests sent outside the frontend.",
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
    searchTitle: "Django Job Portal API with Role-Based Access",
    kind: "Backend",
    summary: "A Django REST API for a job portal with JWT login and role-based permissions for recruiters, candidates, trainers, and admins.",
    description:
      "A Django REST backend where recruiters post jobs, candidates apply, and trainers list their services, with an admin over all of it.",
    implementation: "JWT access and refresh tokens authenticate users, while role-based permissions separate the four workflows. An ownership check on job edits restricts changes to the recruiter who posted the listing or an administrator.",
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
    searchTitle: "Django Learning Management System API",
    kind: "Backend",
    summary: "A Django REST API for a learning management system, with course publishing, student enrollment, JWT authentication, and admin reporting.",
    description:
      "A Django REST backend for online courses, built around three roles: instructor, student and admin.",
    implementation: "The API models publishing and enrollment as separate actions. Instructors can publish courses, students can enroll, and administrators can retrieve user totals by role. The enrollment check prevents a student from joining the same course twice.",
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
    searchTitle: "Django Task Manager API with Search & Filters",
    kind: "Backend",
    summary: "A Django REST task manager API with user accounts, task categories, multi-keyword search, completion filters, and paginated results.",
    description: "A Django REST backend for a to-do app, with accounts and a separate view for admins.",
    implementation: "Task list endpoints support searches across titles, descriptions, and categories. Completion filters let the frontend request open or completed tasks, and pagination exposes the totals needed to display results one page at a time.",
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
    searchTitle: "Django Notes API with CRUD & Due Dates",
    kind: "Backend",
    summary: "A Django REST notes API with CRUD endpoints, due dates, PATCH updates, and timestamps for each note.",
    description: "A Django REST backend that creates, reads, updates and deletes notes, each with a title, description and due date.",
    implementation: "Django REST Framework exposes create, read, update, and delete (CRUD) operations. Clients can use PATCH to change a single field, such as a due date. Timestamps show when a note was created and last edited.",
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
