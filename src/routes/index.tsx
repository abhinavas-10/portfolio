import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import type { Variants } from "motion/react";
import { ArrowRight, ArrowUpRight, Menu, X, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

// ===== Resume and certificates =====
const RESUME_PATH = "/Abhinav%20a%20s.pdf";
const CERTIFICATES_URL =
  "https://drive.google.com/drive/folders/19XM01C6Ys4guD4tN00iTfVpxxaFGK4iD?usp=drive_link";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abhinav A S — Python Full Stack Developer in Bengaluru" },
      {
        name: "description",
        content:
          "I build Django and Flask APIs and React applications. Explore my e-commerce, phishing detection and food delivery projects, resume and experience.",
      },
      { property: "og:title", content: "Abhinav A S — Python Full Stack Developer in Bengaluru" },
      {
        property: "og:description",
        content:
          "I build Django and Flask APIs and React applications. Explore my e-commerce, phishing detection and food delivery projects, resume and experience.",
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
          "I build Django and Flask APIs and React applications. Explore my e-commerce, phishing detection and food delivery projects, resume and experience.",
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

const projects = [
  {
    number: "01",
    slug: "nova",
    title: "NOVA",
    subtitle: "Fashion e-commerce platform",
    hasScreenshot: true,
    screenshotPath: "/projects/nova.jpg",
    alt: "NOVA streetwear storefront",
    problem: "The catalog was slow to load and some products had no matching photos.",
    solution:
      "I cached public catalog responses and added photo checks. Of 75 products, 47 had matching images. The other 28 are still available to staff for updates.",
    details:
      "I kept the full inventory in the admin view and added a filter for missing photos. The storefront reads a separate public catalog with a 60-second cache. I also resolved 54 TypeScript errors and verified the production build.",
    stack: ["React", "TypeScript", "Django REST Framework", "PostgreSQL", "Cloudinary"],
    liveUrl: "https://nova-fashion-house.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/NOVA",
  },
  {
    number: "02",
    slug: "phishield",
    title: "PHISHIELD",
    subtitle: "Machine learning for phishing detection",
    hasScreenshot: true,
    screenshotPath: "/projects/phishield.jpg",
    alt: "PHISHIELD URL scanner and scan form",
    problem:
      "How can a user tell the difference between a phishing prediction and a scan that failed?",
    solution:
      "I connected a React scanner to a Flask prediction API. The interface separates sample data, invalid input, failed requests and completed predictions.",
    stack: ["Python", "Flask", "Scikit-learn", "React", "TypeScript"],
    liveUrl: "https://phishield-gamma.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/PHISHIELD",
  },
  {
    number: "03",
    slug: "foodrush",
    title: "FoodRush",
    subtitle: "Food delivery platform",
    hasScreenshot: true,
    screenshotPath: "/projects/foodrush.jpg",
    alt: "FoodRush restaurant discovery page",
    problem:
      "Customers, restaurant owners and delivery partners need different views of the same order.",
    solution:
      "I built a demo ordering flow with three role-specific views, from restaurant discovery and checkout to live delivery updates.",
    details:
      "Customers browse restaurants and place a demo order. Restaurant owners manage incoming orders, and delivery partners update delivery progress. The React interface shows status changes from the Django REST API so customers can follow their order.",
    stack: ["React", "TypeScript", "Python", "Django REST Framework", "PostgreSQL"],
    liveUrl: "https://food-rush-mu.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/FoodRush",
  },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

const reveal: Variants = {
  hidden: { y: "110%" },
  visible: (i = 0) => ({
    y: 0,
    transition: { duration: 0.72, delay: 0.08 + i * 0.09, ease: easeOut },
  }),
};

function LineReveal({
  children,
  index = 0,
  className = "",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        custom={index}
        variants={reveal}
        initial="hidden"
        animate="visible"
      >
        {children}
      </motion.span>
    </span>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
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

function MagneticLink({
  children,
  className = "",
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  };

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 650, damping: 42, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 650, damping: 42, mass: 0.35 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX - 8);
      cursorY.set(event.clientY - 8);
    };
    const over = (event: globalThis.MouseEvent) => {
      const target = event.target;
      setActive(target instanceof Element && Boolean(target.closest("a, button, [data-cursor]")));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden
      className="custom-cursor"
      data-active={active}
      style={{ x: springX, y: springY }}
    />
  );
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [allowVideo, setAllowVideo] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 801px) and (prefers-reduced-motion: no-preference)",
    );
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const update = () => setAllowVideo(query.matches && !connection?.saveData);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const { scrollYProgress } = useScroll();
  const titleY = useTransform(scrollYProgress, [0, 0.25], [0, 120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0.15]);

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
        if (current) setActiveSection(current.id);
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
    <header className="hero" id="top">
      <div
        className={`hero-media${videoReady && !videoFailed ? " hero-media-playing" : ""}`}
        aria-hidden
      >
        {allowVideo && !videoFailed ? (
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/hero-poster.svg"
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              setVideoFailed(true);
              setVideoReady(false);
            }}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        ) : null}
        <div className="hero-overlay" />
      </div>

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
        <a className="wordmark" href="#top" aria-label="Back to top">
          AAS / 26
        </a>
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
          {navLink("skills", "Skills")}
          {navLink("work", "Projects")}
          {navLink("experience", "Experience")}
          {navLink("contact", "Contact")}
          <ResumeLink label="Resume" />
          <a href={CERTIFICATES_URL} target="_blank" rel="noreferrer">
            Certificates
          </a>
          <ThemeToggle />
        </div>
      </nav>

      <motion.div className="hero-type" style={{ y: titleY, opacity: titleOpacity }}>
        <p className="hero-kicker">Bengaluru, India · Open to work</p>
        <h1>
          <LineReveal index={0}>ABHINAV A S</LineReveal>
          <LineReveal index={1} className="hero-role">
            PYTHON FULL STACK DEVELOPER
          </LineReveal>
        </h1>
      </motion.div>

      <div className="hero-bottom">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          I build web applications with Python, Django and React. I am looking for a full-time
          backend or full-stack developer role.
        </motion.p>
        <div className="hero-actions" aria-label="Portfolio links">
          <a className="primary-action" href="#work">
            View Projects <ArrowRight aria-hidden size={16} />
          </a>
          <ResumeLink label="View Resume" />
          <a href={CERTIFICATES_URL} target="_blank" rel="noreferrer">
            Certificates <ArrowUpRight aria-hidden size={16} />
          </a>
          <a href="https://github.com/abhinavas-10" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abhinav-a-s-korattiyil/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </header>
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
            I am Abhinav A S, an Artificial Intelligence and Data Science graduate based in
            Bengaluru. I use Django and Flask to build APIs, SQL to work with data, and React and
            TypeScript to build interfaces.
          </p>
          <p>
            My projects tackle everyday problems, from keeping a storefront fast when its backend is
            slow to helping users understand a phishing prediction.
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
function Project({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article className={`project ${index % 2 ? "project-reverse" : ""}`}>
      <a
        className="project-visual"
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title} demo in a new tab`}
      >
        {project.hasScreenshot && project.screenshotPath ? (
          <img
            src={project.screenshotPath}
            width={1280}
            height={800}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span>{project.title}</span>
        )}
      </a>
      <div className="project-copy">
        <p className="project-type">Selected work / {project.number}</p>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <div className="case-note">
          <span>Problem</span>
          <p>{project.problem}</p>
        </div>
        <div className="case-note">
          <span>Solution</span>
          <p>{project.solution}</p>
        </div>
        {project.details && (
          <details className="build-notes">
            <summary>How I built it</summary>
            <p>{project.details}</p>
          </details>
        )}
        <ul className="stack-list" aria-label="Technology stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="project-links">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} live demo`}
          >
            Live Demo <ArrowUpRight aria-hidden size={17} />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            GitHub <ArrowUpRight aria-hidden size={17} />
          </a>
          {project.slug === "phishield" && (
            <Link to="/work/phishield">
              Case Study <ArrowRight aria-hidden size={17} />
            </Link>
          )}
        </div>
      </div>
    </article>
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
        <p>Hiring for a Python or full-stack role?</p>
        <h2>
          LET’S MAKE
          <br />
          <em>IT WORK.</em>
        </h2>
        <MagneticLink href="mailto:abhinavasashok@gmail.com" className="email-link">
          abhinavasashok@gmail.com <ArrowUpRight aria-hidden />
        </MagneticLink>
        <ContactForm />
      </div>
      <div className="footer-row">
        <span>Available for software development opportunities</span>
        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/abhinav-a-s-korattiyil/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="https://github.com/abhinavas-10" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <ResumeLink label="Resume" />
          <a href={CERTIFICATES_URL} target="_blank" rel="noreferrer">
            Certificates
          </a>
        </div>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}

const formEndpoint = import.meta.env["VITE_FORMSPREE_ENDPOINT"]?.trim();

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "config">(
    "idle",
  );
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formEndpoint) {
      setStatus("config");
      setStatusMessage(
        "The contact form is not connected yet. Please use LinkedIn while the form endpoint is configured.",
      );
      return;
    }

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
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setValues({ name: "", email: "", message: "" });
      setStatus("success");
      setStatusMessage("Thanks — your message was sent successfully.");
    } catch {
      setStatus("error");
      setStatusMessage("Your message could not be sent. Please try again or use LinkedIn.");
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-heading">
        <p>Or send a short note.</p>
        {!formEndpoint ? <span>Form endpoint not configured yet.</span> : null}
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
      <CustomCursor />
      <div className="grain" aria-hidden />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <section className="work section-pad" id="work" aria-labelledby="work-title">
          <SectionLabel number="03">Selected work</SectionLabel>
          <div className="work-heading">
            <h2 id="work-title">
              BUILT TO
              <br />
              BE USED.
            </h2>
            <p>Selected projects in e-commerce, phishing detection, and food delivery.</p>
          </div>
          <div className="projects">
            {projects.map((project, index) => (
              <Project key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>
        <Experience />
        <Contact />
      </main>
    </>
  );
}
