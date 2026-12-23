import { createFileRoute } from "@tanstack/react-router";
import { CaseStudy } from "@/components/CaseStudy";
import { projects } from "@/lib/projects";
const project = projects.find((item) => item.slug === "foodrush")!;
const content = {
  summary:
    "I built a demo ordering workflow that lets customers, restaurant owners and delivery partners follow the same order from checkout to delivery.",
  flowTitle: "How an order update travels.",
  steps: [
    "React client",
    "Django API",
    "Role check",
    "Database commit",
    "Order event",
    "Tracking view",
  ],
  sections: [
    {
      title: "One order, four roles",
      body: "Customers place demo orders, owners manage incoming orders, delivery partners update progress and administrators oversee the platform. The public demo supports browsing. Checkout does not collect money.",
    },
    {
      title: "Keeping updates private",
      body: "The client authenticates before subscribing to an order. The server checks whether that user is involved in the order before joining the channel. It publishes status changes after the database commits the update.",
    },
    {
      title: "Lost connections",
      body: "If the WebSocket disconnects, the client retries with increasing delays and requests the order details every 12 seconds until it reconnects. This keeps the tracking screen useful during interruptions.",
    },
    {
      title: "What passed locally",
      body: "The December 4, 2026 QA run passed 74 Django tests, 15 Node tests and 11 Playwright tests. A double-click on checkout created one demo order. The run used an isolated SQLite database. Hosted WebSocket delivery and concurrent PostgreSQL writes still need separate verification.",
    },
  ],
};
const title = "FoodRush Case Study — Abhinav A S";
const url = "https://abhinavas.vercel.app" + project.path;
const image = "https://abhinavas.vercel.app" + project.screenshotPath;
export const Route = createFileRoute("/work/foodrush")({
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
