import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/CaseStudy";
import { projects } from "@/lib/projects";
const project = projects.find((item) => item.slug === "nova")!;
const content = {
  summary:
    "I separated the public storefront from the inventory view so shoppers see products with photos and staff can fix incomplete listings.",
  flowTitle: "How products reach the storefront.",
  steps: [
    "Django API",
    "Catalog check",
    "CDN cache",
    "Photo check",
    "Search filters",
    "Product grid",
  ],
  sections: [
    {
      title: "One catalog, two views",
      body: "I kept the complete inventory available to staff and added a missing-photo filter. The storefront checks for a store photo or a matching local preview before returning an item in search, category pages or related products.",
    },
    {
      title: "Sharing requests",
      body: "I made concurrent reads share one pending catalog request. The shared route accepts only public GET and HEAD requests. It fetches a fixed upstream URL without forwarding the visitor’s cookies.",
    },
    {
      title: "Freshness and failure",
      body: "I set a 60-second CDN cache lifetime with a 30-second revalidation window. A new photo can take time to appear. If the upstream response fails validation, the route returns a 502 response with caching disabled so the next request can retry.",
    },
    {
      title: "What the tests check",
      body: "The catalog tests simulate a GET and a HEAD arriving together and check for one upstream call. Another test supplies a service error, malformed data and a valid catalog in sequence to check recovery. These checks use simulated responses. Live latency still depends on the backend.",
    },
  ],
};
const title = "NOVA Case Study — Abhinav A S";
const url = "https://abhinavas.vercel.app" + project.path;
const image = "https://abhinavas.vercel.app" + project.screenshotPath;
export const Route = createFileRoute("/work/nova")({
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
