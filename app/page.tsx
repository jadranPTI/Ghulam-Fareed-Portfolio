import aboutPhoto from "@/public/art/about-ai.webp";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banner from "@/components/Banner";
import BookSession from "@/components/BookSession";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import Journey from "@/components/Journey";
import Mockup from "@/components/Mockup";
import Socials from "@/components/Socials";
import Stack from "@/components/Stack";
import Testimonials from "@/components/Testimonials";
import { projects, type Project } from "@/data/projects";
import { education, focus, skills, sampleTestimonials, services, site, stats, testimonials, titles } from "@/data/site";
import portrait from "@/public/ghulam-fareed-hero.jpg";

const productionSiteVerification = site.url === "https://ghulam-fareed-portfolio-theta.vercel.app"
  ? "PyM34xz_wEG_JSlcf9k7RfeAKKjCWJDEAxKIwVKW5fI"
  : undefined;

export const metadata: Metadata = {
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || productionSiteVerification },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/ghulam-fareed-hero.jpg`,
      jobTitle: site.role,
      description: site.description,
      email: `mailto:${site.email}`,
      worksFor: { "@type": "Organization", name: site.company },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.place },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
      sameAs: [site.github, site.linkedin, site.facebook],
      knowsAbout: focus,
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, author: { "@id": `${site.url}/#person` } },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: `${site.name} | ${site.role} in ${site.city}`,
      description: site.description,
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
    },
  ],
};

function Cards({ list }: { list: Project[] }) {
  return (
    <div className="cards">
      {list.map((p) => (
        <article className="card" key={p.slug}>
          {p.kind === "Backend" ? <Banner project={p} /> : <Mockup slug={p.slug} alt={p.mockAlt} />}
          <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
          <p>{p.summary}</p>
          <Stack items={p.stack} />
          <Link className="btn btn-fill card-more" href={`/projects/${p.slug}`}>
            View Details<span className="sr"> of {p.title}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

const quotes = testimonials.length || process.env.NODE_ENV === "production" ? testimonials : sampleTestimonials;

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section id="home" className="hero">
        <div className="lines lines-top" aria-hidden="true" />
        <div className="wrap hero-row">
          <div>
            <h1>Hi, I&rsquo;m Ghulam Fareed <span className="grad">{site.role}</span></h1>
            <p className="titles">
              <span className="sr">{titles.join(", ")}</span>
              <span className="titles-window" aria-hidden="true">
                {titles.map((t, i) => <span key={t} style={{ animationDelay: `${i * 3}s` }}>{t}</span>)}
              </span>
            </p>
            <p className="lead">Based in Lahore, Pakistan, I build RAG chatbots, AI agents, and Python REST APIs. I also automate browser and API testing for the products they power.</p>
            <div className="actions">
              <Socials />
            </div>
            <ul className="stats" aria-label="In numbers">
              {stats.map(([n, label]) => <li key={label}><strong className="grad">{n}</strong><span>{label}</span></li>)}
            </ul>
          </div>
          <div className="orb hero-orb">
            <div className="orb-photo">
              <Image src={portrait} alt="Portrait of Ghulam Fareed" preload sizes="(max-width: 860px) 80vw, 440px" />
            </div>
            <span className="badge b1"><Icon name="python" size={26} /></span>
            <span className="badge b2"><Icon name="langchain" size={24} /></span>
            <span className="badge b3"><Icon name="react" size={30} /></span>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="lines glow-right" aria-hidden="true" />
        <div className="wrap">
          <h2>About Me</h2>
          <div className="about-row">
            <Image
              className="about-photo"
              src={aboutPhoto}
              alt="Robotic hand holding a phone with a glowing AI logo on its screen"
              sizes="(max-width: 980px) 380px, 390px"
              placeholder="blur"
            />
            <div>
              <h3 className="grad about-name">I&rsquo;m {site.name}</h3>
              <p>
                I develop document Q&amp;A chatbots and large language model (LLM) applications with Python, LangChain,
                Gemini, and FAISS. My portfolio includes an AI mock interviewer, a multilingual video summarizer,
                and a React and Django e-commerce application.
              </p>
              <p>
                I build REST APIs with FastAPI and Django REST Framework. I use Playwright, Cypress, and Selenium for
                browser regression testing, and Postman to check API responses, authentication, and permissions.
              </p>
              <ul className="focus">
                {focus.map((f) => <li key={f}><span className="grad">{f}</span></li>)}
              </ul>
              <a className="btn btn-fill view-cv" href={site.resume}>View CV</a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="lines glow-left" aria-hidden="true" />
        <div className="wrap">
          <h2>AI, Backend &amp; QA Services</h2>
          <div className="services">
            {services.map((s) => (
              <article className="card" key={s.slug}>
                <h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3>
                <p>{s.text}</p>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <p className="stack">{s.stack}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="wrap">
          <h2>My Skills</h2>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                {list.map((s) => <dd key={s.name}><Icon name={s.icon} size={20} />{s.name}</dd>)}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="lines glow-right" aria-hidden="true" />
        <div className="wrap">
          <h2>AI &amp; Python Projects</h2>
          <Cards list={projects} />
          <p className="also">
            <a className="btn btn-edge btn-big" href={`${site.github}?tab=repositories`}>
              See all projects<span className="sr"> on GitHub</span> <Icon name="arrow" />
            </a>
          </p>
        </div>
      </section>

      <section id="journey" className="section">
        <div className="lines glow-left" aria-hidden="true" />
        <div className="wrap">
          <h2>My Journey</h2>
          <Journey />
        </div>
      </section>

      <section id="testimonials" className="section">
        <div className="wrap">
          <h2>Testimonials</h2>
          {quotes.length ? (
            <Testimonials items={quotes} />
          ) : (
            <div className="invite">
              <p className="lead">Have we worked together? I&rsquo;d be glad to hear how it went.</p>
              <a className="btn btn-edge" href={site.linkedin}>Write a recommendation on LinkedIn <Icon name="linkedin" size={18} /></a>
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="lines glow-contact" aria-hidden="true" />
        <div className="wrap contact">
          <h2>Contact</h2>
          <div className="contact-row">
            <BookSession />
            <ContactForm />
          </div>
          <Socials />
        </div>
      </section>
    </>
  );
}
