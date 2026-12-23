import { Link } from "@tanstack/react-router";
import { Github, ArrowRight, ArrowUpRight } from "lucide-react";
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
            <Github aria-hidden size={17} /> GitHub <ArrowUpRight aria-hidden size={17} />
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
        <p>Selected projects in e-commerce, phishing detection, and food delivery.</p>
      </div>
      <div className="projects">
        {projects.map((project, index) => (
          <Project key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
