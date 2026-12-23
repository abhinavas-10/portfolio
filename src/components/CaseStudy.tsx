import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type ProjectInfo } from "@/lib/projects";

type Study = {
  project: ProjectInfo;
  summary: string;
  flowTitle: string;
  steps: string[];
  sections: { title: string; body: string }[];
};

export function CaseStudy({ project, summary, flowTitle, steps, sections }: Study) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset["theme"] === "dark"), []);
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset["theme"] = theme;
    setDark(!dark);
    localStorage.setItem("portfolio-theme", theme);
  }
  const n = projects.findIndex((item) => item.slug === project.slug) + 1;
  return (
    <main className="case-page">
      <nav className="case-nav" aria-label="Case study navigation">
        <Link to="/" hash="work">
          <ArrowLeft aria-hidden size={16} /> All projects
        </Link>
        <span className="case-nav-tools">
          AAS / Case {String(n).padStart(2, "0")}
          <button
            className="theme-toggle"
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <Sun aria-hidden size={16} /> : <Moon aria-hidden size={16} />}
          </button>
        </span>
      </nav>
      <header className="case-hero">
        <p>Case study / {project.subtitle}</p>
        <h1>{project.title}</h1>
        <div className="case-hero-meta">
          <p>{summary}</p>
          <div>
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight aria-hidden size={16} />
            </a>
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github aria-hidden size={17} /> GitHub <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
        </div>
        <ul className="stack-list" aria-label="Technology stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <a
          className="project-proof"
          href={project.githubUrl + "/blob/" + project.source}
          target="_blank"
          rel="noreferrer"
        >
          <strong>{project.metric}</strong>
          <span>
            {project.proof}
            <ArrowUpRight aria-hidden size={17} />
          </span>
        </a>
      </header>
      <figure className="case-cover">
        <img src={project.screenshotPath} width={1280} height={800} alt={project.alt} />
      </figure>
      <section className="architecture" aria-labelledby="architecture-title">
        <p>System architecture</p>
        <h2 id="architecture-title">{flowTitle}</h2>
        <ol>
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="case-sections" aria-label={project.title + " project details"}>
        {sections.map(({ title, body }, index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <footer className="case-footer">
        <p>Interested in the implementation?</p>
        <Link to="/" hash="contact">
          Get in touch <ArrowUpRight aria-hidden />
        </Link>
        <Link to="/" hash="work">
          Return to projects
        </Link>
      </footer>
    </main>
  );
}
