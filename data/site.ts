import type { IconName } from "./icons";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, ""),
  name: "Ghulam Fareed",
  role: "AI & Automation Engineer",
  description:
    "AI and automation engineer in Lahore, Pakistan. I build RAG chatbots, AI agents, and Python APIs with FastAPI and Django, and automate testing with Playwright.",
  company: "Search O Pal",
  city: "Lahore",
  country: "Pakistan",
  github: "https://github.com/jadranPTI",
  /** Web3Forms key for the contact form. It is public by design and only says which inbox gets the message. */
  formKey: "193f15f4-8fb3-4aca-9704-48b907a2d50b",
  linkedin: "https://www.linkedin.com/in/g-fareed-6597a5268/",
  facebook: "https://www.facebook.com/ahmar.jadran.5",
  whatsapp: "923084450290",
  phone: "+92 308 4450290",
  email: "ahmarjadran75@gmail.com",
  resume: "/ghulam-fareed-ai-engineer-cv.pdf",
  testingResume: "/ghulam-fareed-sqa-engineer-cv.pdf",
};

export const nav = [
  ["Home", "/#home"],
  ["About", "/#about"],
  ["Services", "/#services"],
  ["Skills", "/#skills"],
  ["Projects", "/#projects"],
  ["Journey", "/#journey"],
  ["Testimonials", "/#testimonials"],
  ["Contact", "/#contact"],
] as const;

/** Rotates under the name in the hero, 3 seconds each. The timing in globals.css (.titles-window) is set for five. */
export const titles = ["RAG Chatbot Developer", "LLM App Developer", "Python Backend Engineer", "QA Automation Engineer", "Prompt Engineer"];

/** Pills in the About section. */
export const focus = [
  "AI Application Development",
  "Backend and API Development",
  "Software Test Automation",
  "RAG Chatbots",
  "AI Agents",
  "LLM Integration",
  "Prompt Engineering",
  "Speech to Text",
  "API Testing",
  "Regression Testing",
  "Cross-Browser Testing",
  "Test Case Design",
];

/** Hero numbers. Update them as they grow. */
export const stats = [
  ["3+", "years of experience"],
  ["18+", "projects delivered"],
];

export const services = [
  {
    slug: "rag-chatbot-development",
    title: "RAG Chatbot Development",
    text: "Build a document Q&A chatbot that searches your PDFs and other files, answers from retrieved passages, and handles follow-up questions.",
    items: ["Document ingestion and chunking", "Vector search with FAISS", "Follow-up questions that retain context", "Streaming replies in a web chat"],
    stack: "LangChain, FAISS, Groq, FastAPI",
    approach: "I start with the documents people need to search and a set of questions they actually ask. I use those examples to check which passages the chatbot retrieves and how it responds when the source material has no answer.",
    projects: ["jarvis-rag-chatbot"],
  },
  {
    slug: "ai-agents-and-llm-development",
    title: "AI Agent & LLM Application Development",
    text: "Add AI agents and LLM features to your product, including summaries, interview questions, scoring, and structured feedback that your app can use.",
    items: ["Prompt design and structured output", "Gemini, Groq and OpenAI models", "Speech to text with Whisper", "A React interface to go with it"],
    stack: "Python, LangChain, Gemini, Whisper, FastAPI, React",
    approach: "I define the inputs, expected output, and failure cases before connecting a model to the product. For a scoring or summarization feature, I test examples against the format the frontend expects and handle incomplete or invalid responses at the API boundary.",
    projects: ["ai-mock-interviewer", "ai-video-summarizer"],
  },
  {
    slug: "python-backend-development",
    title: "Python Backend & REST API Development",
    text: "Build Python backends and REST APIs with FastAPI or Django REST Framework, covering authentication, permissions, data models, and database integration.",
    items: ["JWT authentication and role-based access", "Search, filtering and pagination", "PostgreSQL, MySQL or SQLite", "API integration for web and mobile apps"],
    stack: "Python, Django REST Framework, FastAPI",
    approach: "I map workflows and permissions before defining endpoints. For a store, that means separating customer checkout from staff order management. For a job portal, it means checking what recruiters, candidates, trainers, and admins can read or change.",
    projects: ["jadran-meatx", "job-portal-api", "learning-management-api", "blog-rest-api", "task-manager-api", "notes-api"],
  },
  {
    slug: "qa-test-automation",
    title: "QA & Test Automation",
    text: "Automate browser regression tests and REST API checks with Playwright, Cypress, Selenium, and Postman to catch broken workflows before release.",
    items: ["End-to-end tests for critical browser workflows", "Cross-browser smoke and regression testing", "API checks for status codes, response data, and errors", "Reproducible defect reports with evidence"],
    stack: "Playwright, Cypress, Selenium, Postman",
    approach: "I start with workflows where a failure would block users, such as signing in or completing checkout. From there, I cover common error paths and check API permissions and responses so failures can be traced to the right part of the application.",
    projects: [],
  },
];

type Skill = { name: string; icon: IconName };

export const skills: [string, Skill[]][] = [
  ["AI", [
    { name: "Generative AI", icon: "sparkles" },
    { name: "Agentic AI", icon: "bot" },
    { name: "RAG", icon: "search" },
    { name: "LangChain", icon: "langchain" },
    { name: "LangGraph", icon: "langgraph" },
    { name: "Gemini", icon: "googlegemini" },
    { name: "Whisper", icon: "openai" },
    { name: "Hugging Face", icon: "huggingface" },
    { name: "Embedding Models", icon: "vectors" },
  ]],
  ["Backend", [
    { name: "Python", icon: "python" },
    { name: "Django REST", icon: "django" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "JWT login", icon: "jsonwebtokens" },
    { name: "REST APIs", icon: "braces" },
    { name: "Data pipelines", icon: "workflow" },
  ]],
  ["Frontend", [
    { name: "React", icon: "react" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Tailwind CSS", icon: "tailwindcss" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "HTML", icon: "html5" },
    { name: "CSS", icon: "css3" },
  ]],
  ["AI Productivity Tools", [
    { name: "ChatGPT", icon: "openai" },
    { name: "Codex", icon: "codex" },
    { name: "OpenAI Dots", icon: "openai" },
    { name: "Claude", icon: "claude" },
    { name: "Claude Code", icon: "claudecode" },
    { name: "Gemini", icon: "googlegemini" },
    { name: "GitHub Copilot", icon: "githubcopilot" },
    { name: "Windsurf", icon: "windsurf" },
    { name: "Groq", icon: "groq" },
    { name: "Perplexity", icon: "perplexity" },
    { name: "NotebookLM", icon: "notebooklm" },
  ]],
  ["Database", [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MySQL", icon: "mysql" },
    { name: "SQLite", icon: "sqlite" },
    { name: "Vector Databases", icon: "database" },
    { name: "FAISS", icon: "meta" },
  ]],
  ["Software Testing", [
    { name: "Playwright", icon: "playwright" },
    { name: "Cypress", icon: "cypress" },
    { name: "Selenium", icon: "selenium" },
    { name: "Postman", icon: "postman" },
    { name: "API testing", icon: "plug" },
    { name: "Regression testing", icon: "history" },
    { name: "Test case design", icon: "checklist" },
  ]],
  ["Deployment and version control", [
    { name: "Render", icon: "render" },
    { name: "Vercel", icon: "vercel" },
    { name: "Cloudflare", icon: "cloudflare" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
  ]],
  ["Teamwork", [
    { name: "Agile and Scrum", icon: "sprint" },
    { name: "Asana", icon: "asana" },
    { name: "Trello", icon: "trello" },
    { name: "Figma", icon: "figma" },
  ]],
];

export const education = {
  degree: "BS Information Technology",
  place: "Government College University Faisalabad",
  time: "2020 to 2024",
  note: "Final-year project: sentiment analysis of hotel reviews, with recommendations.",
};

/** The story under My Projects, oldest first. `panel` names the picture in components/Journey.tsx. */
export const journey: {
  time: string; title: string; place: string; text: string; points: string[];
  panel: "fyp" | "learning" | "tests" | "backend" | "ai";
}[] = [
  {
    time: "2020 to 2024",
    title: "BS Information Technology",
    place: "Government College University Faisalabad",
    text: "This is where I learned programming and how software is built.",
    points: [
      "Final-year project: sentiment analysis of hotel reviews",
      "It sorts guest reviews by sentiment and uses the results to make recommendations",
    ],
    panel: "fyp",
  },
  {
    time: "3 months",
    title: "Software Testing Intern",
    place: "Simcoe IT, Lahore",
    text: "My first step into the industry. I spent these three months learning how testing works on real web applications.",
    points: [
      "Learned to turn a requirement into test cases",
      "Practised manual testing on forms, login and navigation",
      "Learned to report a bug so a developer can reproduce it",
    ],
    panel: "learning",
  },
  {
    time: "March 2024 to March 2025 (1 year)",
    title: "SQA Automation Engineer",
    place: "Simcoe IT, Lahore",
    text: "After the internship I moved into a full testing role at the same company, automating tests with Python frameworks and Cypress.",
    points: [
      "Automated browser tests with Playwright and Selenium in Python, and Cypress in JavaScript",
      "Covered positive and negative cases for forms, authentication and navigation",
      "Logged defects with steps and screenshots, then retested every fix",
    ],
    panel: "tests",
  },
  {
    time: "Before the AI projects",
    title: "Backend development",
    place: "Python, Django REST Framework and SQLite",
    text: "Testing APIs led me to build them. These projects taught me the backend skills I now use behind AI apps.",
    points: [
      "Designed REST APIs with token login and user roles",
      "Added search, filters and pagination",
    ],
    panel: "backend",
  },
  {
    time: "March 2025 to present",
    title: "AI & Automation Engineer",
    place: "Search O Pal, Lahore",
    text: "Today I build AI features and the services behind them, and I still test what I ship.",
    points: [
      "Build AI features with Gemini and LangChain, including an interview agent for a job portal",
      "Connect React interfaces to FastAPI and Django REST backends",
      "Built Jadran MeatX, a complete store with a customer website and an admin dashboard",
      "Automate browser tests in Playwright, Cypress and Selenium",
    ],
    panel: "ai",
  },
];

export type Testimonial = { quote: string; name: string; role: string };

/** Real quotes only, in the words the client or manager wrote. Three or more start the loop. */
export const testimonials: Testimonial[] = [
  // { quote: "What they wrote", name: "Their name", role: "Role, company" },
];

/**
 * Draft quotes with fictional company names for the development preview.
 * Add each person's approved wording and confirmed role and company to `testimonials` above.
 */
export const sampleTestimonials: Testimonial[] = [
  {
    quote: "I could explain what our team needed in plain language and see those details reflected in the finished work. The handover was straightforward, and we felt comfortable using it on our own.",
    name: "Hassan Raza",
    role: "Business owner, Aabcrest Poultry Supply",
  },
  {
    quote: "I appreciated being able to review the work as it progressed. When we asked for changes, the updates were easy to follow, and the final result felt simple to use.",
    name: "Amna Yousafzai",
    role: "Business owner, Saffron Quay Foods",
  },
  {
    quote: "Our team always knew what was ready to review and where input was needed. The updates made it easy to make decisions and keep the work moving.",
    name: "Syed Bilal",
    role: "Team lead, Cedarloom Talent",
  },
  {
    quote: "The code was easy to read, and the implementation choices were explained clearly during review. That made it easier for our team to pick up the work and make changes later.",
    name: "Ahsan Shafique",
    role: "Senior developer, Copperfen Systems",
  },
  {
    quote: "Feedback from testing was handled carefully. Each fix came with enough context for us to verify it and check whether it affected anything else.",
    name: "Hafiz Asad Pervaiz",
    role: "QA lead, Veridune QA",
  },
];
