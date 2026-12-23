import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/CaseStudy";
import { projects } from "@/lib/projects";
const project = projects.find((item) => item.slug === "phishield")!;
const content = {
  summary:
    "I built a React interface for a Flask URL classifier that keeps each prediction tied to the address the user submitted.",
  flowTitle: "How a scan works.",
  steps: ["URL input", "Flask API", "URL features", "ML model", "Prediction", "Result view"],
  sections: [
    {
      title: "The problem",
      body: "A slow request could leave the scanner running. Sample results on the page also made it difficult to tell which address the service had checked.",
    },
    {
      title: "Matching results",
      body: "I give each request a sequence number and invalidate it when the input changes. The interface clears the old verdict and ignores any response whose number no longer matches the current request.",
    },
    {
      title: "Service failures",
      body: "I used AbortController to stop waiting for a response after 15 seconds. If a request fails, the scanner shows an error and lets the user retry. A failed request never counts as a safe verdict.",
    },
    {
      title: "Sample history",
      body: "I separated sample scans from submitted results and gave the examples fixed timestamps so the server and browser render the same history.",
    },
    {
      title: "Verification",
      body: "I simulated an unavailable prediction service in a browser test and checked that the scan button became available again. A prediction is one signal to consider before opening a link.",
    },
  ],
};
const title = "PHISHIELD Case Study — Abhinav A S";
const url = "https://abhinavas.vercel.app" + project.path;
const image = "https://abhinavas.vercel.app" + project.screenshotPath;
export const Route = createFileRoute("/work/phishield")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: content.summary },
      { property: "og:title", content: title },
      { property: "og:description", content: content.summary },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: project.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: content.summary },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: () => <CaseStudy project={project} {...content} />,
});
