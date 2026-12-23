import { Link } from "@tanstack/react-router";
import { Github, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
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
        <img
          src={project.screenshotPath}
          width={1280}
          height={800}
          alt={project.alt}
          loading="lazy"
          decoding="async"
        />
      </a>
      <div className="project-copy">
        <p className="project-type">Selected work / {String(index + 1).padStart(2, "0")}</p>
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
        <a
          className="project-proof"
          href={project.githubUrl + "/blob/" + project.source}
          target="_blank"
          rel="noreferrer"
        >
          <strong>{project.metric}</strong>
          <span>
            {project.proof} <ArrowUpRight aria-hidden size={15} />
          </span>
        </a>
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
            <Github aria-hidden size={17} /> GitHub <ArrowUpRight aria-hidden size={17} />
          </a>

          <Link to={project.path} aria-label={project.title + " case study"}>
            Case Study <ArrowRight aria-hidden size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectCollection() {
  return (
    <section className="work section-pad" id="work" aria-labelledby="work-title">
      <SectionLabel number="03">Selected work</SectionLabel>
      <div className="work-heading">
        <h2 id="work-title">
          BUILT TO
          <br />
          BE USED.
        </h2>
        <p>Selected projects in e-commerce, food delivery, and phishing detection.</p>
      </div>
      <div className="projects">
        {projects.map((project, index) => (
          <Project key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
