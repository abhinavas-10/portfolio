import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { Variants } from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Copy,
  Check,
  MapPin,
  Github,
  Linkedin,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { HeroName } from "@/components/HeroName";
import { ProjectCollection } from "@/components/ProjectCollection";
import { Button } from "@/components/ui/button";

// ===== Resume and certificates =====
const EMAIL = "abhinavasashok@gmail.com";
const RESUME_PATH = "/Abhinav%20a%20s.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abhinav A S — Python Full Stack Developer in Bengaluru" },
      {
        name: "description",
        content:
          "Based in Bengaluru, India, and originally from Kozhikode, Kerala, I build Django and Flask APIs and React applications. Explore my e-commerce, food delivery and phishing detection projects, resume and experience.",
      },
      { property: "og:title", content: "Abhinav A S — Python Full Stack Developer in Bengaluru" },
      {
        property: "og:description",
        content:
          "Based in Bengaluru, India, and originally from Kozhikode, Kerala, I build Django and Flask APIs and React applications. Explore my e-commerce, food delivery and phishing detection projects, resume and experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://abhinavas.vercel.app/" },
      { property: "og:image", content: "https://abhinavas.vercel.app/og-image.png" },
      {
        property: "og:image:alt",
        content: "Abhinav A S — Python Full Stack Developer in Bengaluru",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Abhinav A S — Python Full Stack Developer in Bengaluru" },
      {
        name: "twitter:description",
        content:
          "Based in Bengaluru, India, and originally from Kozhikode, Kerala, I build Django and Flask APIs and React applications. Explore my e-commerce, food delivery and phishing detection projects, resume and experience.",
      },
      { name: "twitter:image", content: "https://abhinavas.vercel.app/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://abhinavas.vercel.app/" }],
  }),
  component: Portfolio,
});

const skills = [
  "Python",
  "Django",
  "Flask",
  "REST APIs",
  "SQL",
  "PostgreSQL",
  "React",
  "TypeScript",
  "Git",
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const reveal: Variants = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({
    y: 0,
    transition: { duration: 0.72, delay: 0.08 + i * 0.09, ease: easeOut },
  }),
};

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

const LINKEDIN_URL = "https://www.linkedin.com/in/abhinav-a-s-korattiyil/";
const profiles = [
  { name: "GitHub", url: "https://github.com/abhinavas-10", Icon: Github },
  { name: "LinkedIn", url: LINKEDIN_URL, Icon: Linkedin },
];

function ProfileLinks({ showLabels = false }: { showLabels?: boolean }) {
  return profiles.map(({ name, url, Icon }) => (
    <a
      key={name}
      aria-label={name}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={name}
    >
      <Icon aria-hidden size={showLabels ? 18 : 22} />
      {showLabels && name}
    </a>
  ));
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const useDark = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset["theme"] = useDark ? "dark" : "light";
    setDark(useDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset["theme"] = next ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
  };

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      {dark ? <Sun aria-hidden size={16} /> : <Moon aria-hidden size={16} />}
    </button>
  );
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [activeSection, setActiveSection] = useState("top");
  useEffect(() => {
    const sections = ["top", "about", "skills", "work", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame = 0;
    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.3;
        const current =
          sections.find((section) => {
            const bounds = section.getBoundingClientRect();
            return bounds.top <= marker && bounds.bottom > marker;
          }) ?? sections[0];
        if (current) setActiveSection(current.id === "skills" ? "about" : current.id);
      });
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const navLink = (id: string, label: string) => (
    <a href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>
      {label}
    </a>
  );

  return (
    <>
      <nav
        className="hero-nav"
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setMenuOpen(false);
        }}
      >
        <div className="brand-row">
          <a className="wordmark" href="#top" aria-label="Back to top">
            AAS<span>.</span>
          </a>
          <a className="availability" href="#contact" aria-label="Open to work — contact Abhinav">
            Open to work
          </a>
        </div>
        <button
          type="button"
          className="menu-trigger"
          aria-controls="nav-links"
          aria-expanded={menuOpen}
          ref={menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}{" "}
          {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
        <div id="nav-links" className="hero-nav-links" data-open={menuOpen}>
          {navLink("top", "Home")}
          {navLink("about", "About")}
          {navLink("work", "Projects")}
          {navLink("experience", "Experience")}
          {navLink("contact", "Contact")}
        </div>
        <div className="hero-tools">
          <ProfileLinks />
          <ThemeToggle />
        </div>
      </nav>
      <header
        className="hero"
        id="top"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const el = event.currentTarget;
          const box = el.getBoundingClientRect();
          el.style.setProperty(
            "--drift-x",
            ((event.clientX - box.left) / box.width - 0.5) * 16 + "px",
          );
          el.style.setProperty(
            "--drift-y",
            ((event.clientY - box.top) / box.height - 0.5) * 8 + "px",
          );
        }}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty("--drift-x");
          currentTarget.style.removeProperty("--drift-y");
        }}
      >
        <div className="cover">
          <div className="cover-art">
            <div className="orbits" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <HeroName />
            <img
              className="cover-figure"
              alt=""
              src="/abhinav-illustration.webp"
              width="887"
              height="1774"
              fetchPriority="high"
              draggable="false"
            />
          </div>
          <div className="cover-role">
            <p>
              Python Full Stack <br />
              Developer
            </p>
            <ul className="cover-stack" aria-label="Main technologies">
              {["Python", "Django", "React", "SQL"].map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <span>
              <MapPin size={18} aria-hidden /> Based in Bengaluru, India
            </span>
          </div>
          <div className="cover-actions">
            <a className="cover-projects" href="#work">
              View projects <ArrowUpRight aria-hidden size={22} />
            </a>
            <a
              aria-label="Download resume PDF"
              className="cover-resume"
              href={RESUME_PATH}
              download="Abhinav-A-S-Resume.pdf"
            >
              Resume <ArrowDown aria-hidden size={19} />
            </a>
          </div>
          <div className="cover-guide">
            <a href="#about" aria-label="Scroll to profile">
              Scroll <ArrowDown aria-hidden size={16} />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <SectionLabel number="01">Profile</SectionLabel>
      <motion.div
        className="about-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.p className="about-lead" variants={reveal}>
          From a Python API
          <br /> to a working app.
        </motion.p>
        <motion.div className="about-copy" variants={reveal}>
          <p>
            I am Abhinav A S, an Artificial Intelligence and Data Science graduate. Originally from
            Kozhikode, Kerala, I am currently based in Bengaluru. I use Django and Flask to build
            APIs, SQL to work with data, and React and TypeScript to build interfaces.
          </p>
          <p>
            I am looking for Python backend and full-stack roles. My projects cover catalog caching,
            order tracking and error handling in a machine learning application.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Skills() {
  const entries = [...skills, ...skills];
  return (
    <section className="skills" id="skills" aria-label="Technical skills">
      <p className="skill-folio">02 / Toolkit</p>
      <div className="marquee-row">
        <div className="marquee-track">
          {entries.map((skill, index) => (
            <span key={`${skill}-${index}`}>
              <i />
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="skill-notes section-pad">
        <span>Frontend — React, TypeScript, JavaScript, HTML, CSS</span>
        <span>Backend — Python, Django REST Framework, Flask</span>
        <span>Databases — PostgreSQL, MySQL, SQLite</span>
        <span>Tools — Git, GitHub, Postman, VS Code</span>
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section className="experience section-pad" id="experience">
      <SectionLabel number="04">Experience &amp; education</SectionLabel>
      <div className="experience-list">
        <motion.article
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className="experience-year">2026 — Now</span>
          <div>
            <p className="experience-kind">Training</p>
            <h3>Python Full Stack Development Trainee</h3>
            <p>TAP Academy, Bengaluru</p>
            <p className="experience-detail">
              I build Django and Flask applications, write SQL queries and test REST endpoints with
              Postman.
            </p>
          </div>
        </motion.article>
        <motion.article
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className="experience-year">2026</span>
          <div>
            <p className="experience-kind">Internship</p>
            <h3>Android App Development Intern</h3>
            <p>MindMatrix · Remote</p>
            <p className="experience-detail">
              I built Android screens using Kotlin and Jetpack Compose, integrated Firebase and
              tested app flows in Android Studio.
            </p>
          </div>
        </motion.article>
        <motion.article
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="experience-year">2022 — 2026</span>
          <div>
            <p className="experience-kind">Education</p>
            <h3>B.E. Artificial Intelligence &amp; Data Science</h3>
            <p>Srinivas Institute of Technology, Mangalore · VTU</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact section-pad" id="contact">
      <SectionLabel number="05">Contact</SectionLabel>
      <div className="contact-layout">
        <p>Open to Python backend and full-stack roles · Based in Bengaluru, India</p>
        <h2>
          LET’S MAKE
          <br />
          <em>IT WORK.</em>
        </h2>
        <ContactLinks />
        {formEndpoint && <ContactForm />}
      </div>
      <div className="footer-row">
        <span>Based in Bengaluru, India · Available for software development opportunities</span>
        <div className="social-links">
          <ProfileLinks showLabels />
          <ResumeLink label="Resume" />
          <a href={`mailto:${EMAIL}?subject=Certificate%20request`}>Request certificates</a>
        </div>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}

function ContactLinks() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const address = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [copyState]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      if (address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyState("manual");
    }
  }
  return (
    <div className="contact-options">
      <a ref={address} href={"mailto:" + EMAIL} className="email-link">
        {EMAIL}
        <ArrowUpRight aria-hidden />
      </a>
      <div className="contact-shortcuts">
        <button type="button" onClick={copyEmail}>
          {copyState === "copied" ? (
            <Check aria-hidden size={17} />
          ) : (
            <Copy aria-hidden size={17} />
          )}{" "}
          <span aria-live="polite">{copyState === "copied" ? "Email copied" : "Copy email"}</span>
        </button>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
          <Linkedin size={17} aria-hidden />
          LinkedIn
        </a>
        <ResumeLink label="View resume" />
        <a href={RESUME_PATH} download="Abhinav-A-S-Resume.pdf">
          Download PDF <ArrowDown aria-hidden size={16} />
        </a>
      </div>
      {copyState === "manual" && <p role="status">Select and copy the email address above.</p>}
    </div>
  );
}
const formEndpoint = import.meta.env["VITE_FORMSPREE_ENDPOINT"]?.trim();

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formEndpoint || status === "submitting") return;

    if (
      !values.name.trim() ||
      !values.message.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
    ) {
      setStatus("error");
      setStatusMessage("Please enter your name, a valid email address, and a message.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setValues({ name: "", email: "", message: "" });
      setStatus("success");
      setStatusMessage("Thank you. Your message was submitted.");
    } catch {
      setStatus("error");
      setStatusMessage(
        "I could not confirm delivery. Your message is still here. Please email me directly or use LinkedIn.",
      );
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-heading">
        <p>Or send a short note.</p>
      </div>
      <div className="contact-form-fields">
        <label htmlFor="contact-name">Name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
        />
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
        />
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
        />
      </div>
      <div className="contact-form-actions">
        <Button type="submit" disabled={status === "submitting"} className="contact-submit">
          {status === "submitting" ? "Sending…" : "Send message"}
        </Button>
        {statusMessage ? (
          <p
            className={`contact-form-status contact-form-status-${status}`}
            role={status === "success" ? "status" : "alert"}
          >
            {statusMessage}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function ResumeLink({ label }: { label: string }) {
  return (
    <a className="resume-ready" href={RESUME_PATH} target="_blank" rel="noreferrer">
      {label} <ArrowUpRight aria-hidden size={15} />
    </a>
  );
}

function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="grain" aria-hidden />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <ProjectCollection />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
