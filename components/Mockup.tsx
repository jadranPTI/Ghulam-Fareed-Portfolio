import Image from "next/image";
import type { ReactNode } from "react";
import badge from "@/public/art/meatx-badge.webp";
import beef from "@/public/art/meatx-beef.webp";
import hero from "@/public/art/meatx-hero.webp";
import logo from "@/public/art/meatx-logo.webp";
import mutton from "@/public/art/meatx-mutton.webp";

function Browser({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`m-browser ${className}`}>
      <div className="m-bar"><i /><i /><i /><span>{url}</span></div>
      {children}
    </div>
  );
}

/* The apps below copy their real screens: same layout, wording and colours. */

function Laptop({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`lap ${className}`}>
      <div className="lap-screen">{children}</div>
      <div className="lap-base" />
    </div>
  );
}

function Phone({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={`j-phone ${className}`}>
      <div className="j-head"><b>GF</b><div><strong>Hello, Fareed!</strong><small>We are here to help you.</small></div></div>
      {children}
      <div className="j-input"><span>Write your message...<i /></span></div>
    </div>
  );
}

function Jarvis() {
  return (
    <>
      <Phone className="j-back">
        <div className="j-body j-welcome"><div><strong>Hello, Fareed!</strong><span>JARVIS is here to help you!</span></div></div>
      </Phone>
      <Phone className="j-front">
        <div className="j-body">
          <p className="j-me">Who tells the story in Heart of Darkness?</p><time className="me">12:02 PM</time>
          <p className="j-bot">Marlow. He tells it to the other men aboard the Nellie, a boat anchored on the Thames.</p><time>12:02 PM</time>
          <p className="j-me">Where does he travel?</p><time className="me">12:03 PM</time>
          <p className="j-bot">Up a river in Africa, to reach an ivory agent named Kurtz.</p><time>12:03 PM</time>
        </div>
      </Phone>
    </>
  );
}

function Interviewer() {
  return (
    <>
      <Laptop className="i-lap">
        <div className="i-page">
          <div className="i-time"><span>⏱ 1:42</span></div>
          <div className="i-top"><span>Question 4 of 15</span><span>20% complete</span></div>
          <div className="i-track"><i /></div>
          <div className="i-card">
            <div className="i-tags"><span>Technical</span><span>💻 Programmatic</span></div>
            <h4>Write a function that returns the first non-repeating character in a string.</h4>
            <div className="i-code">
              <small>💻 Code Editor — Write your solution below</small>
              <pre>
                <span><b>1</b><em>function</em> <u>firstUnique</u>(str) {"{"}</span>
                <span><b>2</b>{"  "}<em>const</em> count = {"{}"};</span>
                <span><b>3</b>{"  "}<em>for</em> (<em>const</em> c <em>of</em> str)</span>
                <span><b>4</b>{"    "}count[c] = (count[c] || <i>0</i>) + <i>1</i>;</span>
                <span><b>5</b>{"  "}<em>return</em> [...str].<u>find</u>(c =&gt; count[c] === <i>1</i>);</span>
                <span><b>6</b>{"}"}</span>
              </pre>
            </div>
            <div className="i-btn">Next Question →</div>
          </div>
        </div>
      </Laptop>
      <div className="i-score">
        <strong>Interview Complete</strong>
        <small>Full Stack Developer</small>
        <p><b>75</b> / 100 <span>B+</span></p>
        <ul><li>Technical<b>70</b>/ 100</li><li>Behavioral<b>80</b>/ 100</li><li>Situational<b>75</b>/ 100</li></ul>
      </div>
    </>
  );
}

function Summarizer() {
  return (
    <>
      <Laptop className="s-lap">
        <div className="s-app">
          <div className="s-head"><strong>AI Summarizer</strong><span>📄 Download PDF</span></div>
          <div className="s-back">← Back</div>
          <div className="s-page">
            <div className="s-video">
              <b>How retrieval helps language models</b>
              <svg viewBox="0 0 160 90"><path d="M30 62 58 38 86 56 112 30 134 46M58 38 86 24 112 30M30 62 86 56" /><g><circle cx="30" cy="62" r="5" /><circle cx="58" cy="38" r="6" /><circle cx="86" cy="56" r="5" /><circle cx="112" cy="30" r="7" /><circle cx="134" cy="46" r="5" /><circle cx="86" cy="24" r="4" /></g></svg>
              <i />
              <small>Watch on YouTube</small>
            </div>
            <div className="s-card">
              <strong>Summary</strong>
              <p>The talk explains how retrieval helps a language model answer from trusted documents instead of guessing from memory.</p>
              <p>Files are split into small passages, and each passage is stored as a vector that captures its meaning.</p>
              <p>A question is matched to the closest passages, and the model reads them before it writes its reply.</p>
              <p>The speaker closes with ways to test the answers and spot missing sources.</p>
            </div>
          </div>
        </div>
      </Laptop>
      <div className="s-form">
        <strong>AI Summarizer</strong>
        <small>Summarize any YouTube video instantly</small>
        <div><div className="s-f">Language<span>English</span></div><div className="s-f">Type<span>General summary</span></div></div>
        <div className="s-f">YouTube URL<span>https://www.youtube.com/watch?v=...</span></div>
        <em>Summarize</em>
      </div>
    </>
  );
}

const totals = [
  ["Total Purchases", "3", "#2563eb"],
  ["Total Supplies", "7", "#16a34a"],
  ["Total Users", "5", "#9333ea"],
  ["Total Pending Amount", "Rs. 52,395", "#dc2626"],
  ["Today's Purchase", "Rs. 140,000", "#0891b2"],
  ["Today's Supply", "Rs. 84,050", "#ca8a04"],
];

const supply = [
  ["Date *", "29-12-2026"],
  ["Customer *", "Family Restaurant"],
  ["Weight *", "85.00 kg"],
  ["Rate *", "Rs. 410.00"],
  ["Grand Total (auto)", "Rs. 34,850.00"],
  ["Paid Amount *", "Rs. 20,000.00"],
  ["Remaining *", "Rs. 14,850.00"],
];

function Chicken() {
  return (
    <>
      <Laptop className="i-lap">
        <div className="c-app">
          <div className="c-bar">Chicken Management System<span>— ☐ ✕</span></div>
          <div className="c-page">
            <strong>Dashboard</strong>
            <small>Overview of purchases, supplies, and pending balances</small>
            <ul>{totals.map(([k, v, c]) => <li key={k} style={{ borderLeftColor: c }}>{k}<b>{v}</b></li>)}</ul>
            <small>Quick Actions</small>
            <div className="c-actions"><span>🐔 Purchase Chicken</span><span>📦 Supply Chicken</span></div>
          </div>
        </div>
      </Laptop>
      <div className="c-form">
        <strong>Add Supply</strong>
        {supply.map(([k, v]) => <div key={k}>{k}<span>{v}</span></div>)}
        <em>Save Supply</em>
      </div>
    </>
  );
}

function BlogApi() {
  return (
    <Browser url="Blog API" className="a-main">
      <div className="a-req"><b>GET</b><span>/blogs?search=django</span><em>200</em></div>
      <pre className="a-json">
        <span>{"{"}</span>
        <span>{"  "}<i>"id"</i>: <u>12</u>,</span>
        <span>{"  "}<i>"title"</i>: <s>"Getting started with Django"</s>,</span>
        <span>{"  "}<i>"slug"</i>: <s>"getting-started-django"</s>,</span>
        <span>{"  "}<i>"rating"</i>: <s>"4.5"</s>,</span>
        <span>{"  "}<i>"created_at"</i>: <s>"2025-08-14"</s></span>
        <span>{"}"}</span>
      </pre>
      <div className="a-routes"><span>/comment</span><span>/blog/like</span><span>/login</span></div>
    </Browser>
  );
}

function JobApi() {
  const rows: [string, number[]][] = [
    ["Admin", [1, 0, 0]],
    ["Recruiter", [1, 0, 0]],
    ["Candidate", [0, 1, 0]],
    ["Trainer", [0, 0, 1]],
  ];
  return (
    <Browser url="Job Portal API" className="a-main">
      <table className="r-table">
        <thead><tr><th>Role</th><th>Post job</th><th>Apply</th><th>Add service</th></tr></thead>
        <tbody>
          {rows.map(([role, can]) => (
            <tr key={role}><th>{role}</th>{can.map((c, i) => <td key={i}><i className={c ? "yes" : ""} /></td>)}</tr>
          ))}
        </tbody>
      </table>
      <div className="a-req r-req"><b className="post">POST</b><span>/jobs/</span><em className="bad">403</em></div>
      <p className="r-note">Signed in as a candidate</p>
    </Browser>
  );
}

function LmsApi() {
  return (
    <div className="l-map">
      <svg viewBox="0 0 100 75" preserveAspectRatio="none"><path d="M28 20H72M28 20V56H50M72 20V56H50" /></svg>
      <div className="l-node l-a"><b>User</b><span>username</span><span>role</span></div>
      <div className="l-node l-b"><b>Course</b><span>title</span><span>instructor</span></div>
      <div className="l-node l-c"><b>Enrollment</b><span>student</span><span>course</span><span>enrolled_at</span></div>
    </div>
  );
}

const menu = [["Overview"], ["Products"], ["Categories"], ["Orders", "24"], ["Users"], ["Inquiries", "6"]];
const stats = [["Total orders", "24", "#fbe4e6"], ["Pending orders", "3", "#fff0d9"], ["In progress", "5", "#e4effc"], ["Delivered value", "Rs 92,400", "#e0f4e7"]];
const orders = [
  ["#0024", "Customer A", "Rs 6,000", "Pending", "#fff0d9", "#94600b"],
  ["#0023", "Customer B", "Rs 3,800", "Preparing", "#e4effc", "#275f9e"],
  ["#0022", "Customer C", "Rs 2,100", "On the way", "#e4effc", "#275f9e"],
  ["#0021", "Customer D", "Rs 5,800", "Delivered", "#e0f4e7", "#23693f"],
];

/* the owner's dashboard on the laptop, the customer store on the tablet and the iPhone */
function MeatX() {
  return (
    <>
      <Laptop className="x-lap">
        <div className="x-admin">
          <div className="x-side">
            <Image src={badge} alt="" sizes="60px" />
            <ul>{menu.map(([m, n]) => <li key={m}>{m}{n && <b>{n}</b>}</li>)}</ul>
          </div>
          <div className="x-main">
            <strong>Overview</strong>
            <small>A clear view of what&rsquo;s happening across Jadran MeatX.</small>
            <ul className="x-stats">{stats.map(([k, v, c]) => <li key={k}><i style={{ background: c }} />{k}<b>{v}</b></li>)}</ul>
            <div className="x-orders">
              <strong>Recent orders</strong>
              {orders.map(([id, who, total, status, bg, ink]) => (
                <div key={id}><b>{id}</b><span>{who}</span><b>{total}</b><em style={{ background: bg, color: ink }}>{status}</em></div>
              ))}
            </div>
          </div>
        </div>
      </Laptop>
      <div className="x-tab">
        <Image className="x-photo" src={hero} alt="" sizes="(max-width: 680px) 40vw, 330px" />
        <div className="x-note">Free Lahore delivery on Rs. 3,000 or more</div>
        <div className="x-logo x-dark"><Image src={logo} alt="" sizes="120px" /><span>♡</span><span>☰</span></div>
        <div className="x-hero">
          <small>LAHORE&rsquo;S BUTCHER SINCE 1995</small>
          <strong>Fresh cuts. Prepared to order.</strong>
          <p>Our butchers prepare each cut with care, just the way you like it.</p>
          <span>Shop fresh cuts →</span><span className="x-wa">WhatsApp</span>
          <p>Shariah halal &nbsp;·&nbsp; Chilled delivery</p>
        </div>
      </div>
      <div className="x-phone">
        <div className="x-island" />
        <div className="x-logo"><Image src={logo} alt="" sizes="100px" /><span>☰</span></div>
        <div className="x-shop"><strong>Shop fresh meat</strong><small>Halal beef, mutton, poultry</small></div>
        <p className="x-cats"><b>All Products</b><span>Beef</span><span>Desi Mutton</span></p>
        <div className="x-items">
          <div><Image src={mutton} alt="" sizes="160px" /><i>Best Seller</i><small>Desi Mutton</small><strong>Mutton Chops</strong><p>Rs. 3,000/kg</p><span>Add to cart</span></div>
          <div><Image src={beef} alt="" sizes="160px" /><small>Fresh Veal</small><strong>Veal Mince</strong><p>Rs. 1,800/kg</p><span>Add to cart</span></div>
        </div>
      </div>
    </>
  );
}

function TasksApi() {
  return (
    <Browser url="Task Manager API" className="a-main">
      <div className="a-req"><b>GET</b><span>/tasks?completed=false</span><em>200</em></div>
      <ul className="t-list">
        <li><i />Write API docs<span>Work</span></li>
        <li><i />Review pull request<span>Work</span></li>
        <li><i />Buy groceries<span>Home</span></li>
      </ul>
      <p className="r-note">Page 1 of 1, 3 tasks</p>
    </Browser>
  );
}

function NotesApi() {
  const rows = [["GET", "/notes/", "200"], ["POST", "/notes/", "201"], ["GET", "/notes/7/", "200"], ["PATCH", "/notes/7/", "200"], ["DELETE", "/notes/7/", "204"]];
  return (
    <Browser url="Notes API" className="a-main">
      {rows.map(([m, p, c]) => (
        <div className="a-req" key={m + p}><b className={m === "GET" ? "" : "post"}>{m}</b><span>{p}</span><em>{c}</em></div>
      ))}
    </Browser>
  );
}

const mocks: Record<string, () => ReactNode> = {
  "jarvis-rag-chatbot": Jarvis,
  "ai-mock-interviewer": Interviewer,
  "ai-video-summarizer": Summarizer,
  "chicken-management-system": Chicken,
  "jadran-meatx": MeatX,
  "task-manager-api": TasksApi,
  "notes-api": NotesApi,
  "blog-rest-api": BlogApi,
  "job-portal-api": JobApi,
  "learning-management-api": LmsApi,
};

const apps = ["jarvis-rag-chatbot", "ai-mock-interviewer", "ai-video-summarizer", "chicken-management-system", "jadran-meatx"];

export default function Mockup({ slug, alt }: { slug: string; alt: string }) {
  const Mock = mocks[slug];
  return (
    <div className={apps.includes(slug) ? "stage stage-app" : "stage"} role="img" aria-label={alt}>
      <div className="mock" aria-hidden="true"><Mock /></div>
    </div>
  );
}
