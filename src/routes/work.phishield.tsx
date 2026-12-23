import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Github, ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/work/phishield")({
  head: () => ({
    meta: [
      { title: "PHISHIELD Case Study — Abhinav A S" },
      {
        name: "description",
        content:
          "How Abhinav A S built an AI-powered phishing URL detection experience with Python, Flask, and a Random Forest model.",
      },
      { property: "og:title", content: "PHISHIELD Case Study — Abhinav A S" },
      {
        property: "og:description",
        content:
          "How I connected a URL scanner to Flask and handled timeouts, sample data and late responses.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://abhinavas.vercel.app/work/phishield" },
      { property: "og:image", content: "https://abhinavas.vercel.app/og-image.png" },
      { property: "og:image:alt", content: "ABHINAV A S — PHISHIELD case study" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "PHISHIELD Case Study — Abhinav A S" },
      {
        name: "twitter:description",
        content:
          "How I connected a URL scanner to Flask and handled timeouts, sample data and late responses.",
      },
      { name: "twitter:image", content: "https://abhinavas.vercel.app/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://abhinavas.vercel.app/work/phishield" }],
  }),
  component: PhishieldCaseStudy,
});

const sections = [
  {
    title: "The problem",
    body: "A failed request could leave the scanner running. A sample result on the same page also made it difficult to tell which URL had been checked.",
  },
  {
    title: "How I built it",
    body: "I connected the React form to a Flask prediction API. The API extracts features from a URL and returns a prediction. The interface displays the submitted URL alongside its result.",
  },
  {
    title: "Handling failures",
    body: "I clear the previous result when the input changes. Each request has a sequence number, so a slow response for an earlier URL cannot replace the current result. A failed request lets the user try again.",
  },
  {
    title: "Demo data",
    body: "Generating sample timestamps separately on the server and in the browser caused a rendering error. I used fixed dates for the examples and labeled sample scans separately from submitted results.",
  },
  {
    title: "Verification",
    body: "I simulated an unavailable prediction service in a browser test and checked that the scan button became available again. The scanner presents a prediction, and the user still needs to assess the link before opening it.",
  },
];

function PhishieldCaseStudy() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset["theme"] === "dark");
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset["theme"] = next ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
  };

  return (
    <main className="case-page">
      <nav className="case-nav" aria-label="Case study navigation">
        <Link to="/" hash="work">
          <ArrowLeft aria-hidden size={16} /> All projects
        </Link>
        <span className="case-nav-tools">
          AAS / Case 03{" "}
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <Sun aria-hidden size={16} /> : <Moon aria-hidden size={16} />}
          </button>
        </span>
      </nav>

      <header className="case-hero">
        <p>Case study / Machine learning security</p>
        <h1>PHISHIELD</h1>
        <div className="case-hero-meta">
          <p>
            Building a URL scanner that makes it clear which link was checked and when a scan
            failed.
          </p>
          <div>
            <a
              href="https://phishield-gamma.vercel.app/"
              target="_blank"
              rel="noreferrer"
              aria-label="Open PHISHIELD live demo in a new tab"
            >
              Live Demo <ArrowUpRight aria-hidden size={16} />
            </a>
            <a
              href="https://github.com/abhinavas-10/PHISHIELD"
              target="_blank"
              rel="noreferrer"
              aria-label="Open the PHISHIELD repository in a new tab"
            >
              <Github aria-hidden size={17} /> GitHub <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
        </div>
      </header>

      <motion.figure
        className="case-cover"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src="/projects/phishield.jpg"
          width={1280}
          height={800}
          alt="PHISHIELD scanner with a URL input and a Scan URL button"
        />
      </motion.figure>

      <section className="architecture" aria-labelledby="architecture-title">
        <p>System architecture</p>
        <h2 id="architecture-title">How a scan works.</h2>
        <ol>
          {["User", "Flask API", "Feature Extraction", "ML Model", "Prediction", "Result"].map(
            (step) => (
              <li key={step}>{step}</li>
            ),
          )}
        </ol>
      </section>

      <section className="case-sections" aria-label="PHISHIELD project details">
        {sections.map((section, index) => (
          <motion.article
            key={section.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </motion.article>
        ))}
      </section>

      <footer className="case-footer">
        <p>Explore the working product.</p>
        <a
          href="https://phishield-gamma.vercel.app/"
          target="_blank"
          rel="noreferrer"
          aria-label="Open PHISHIELD in a new tab"
        >
          Open PHISHIELD <ArrowUpRight aria-hidden />
        </a>
        <Link to="/" hash="work">
          Return to projects
        </Link>
      </footer>
    </main>
  );
}
