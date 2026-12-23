import { createFileRoute, Link } from "@tanstack/react-router";
import { ProjectCollection } from "@/components/ProjectCollection";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Selected Work — Abhinav A S" },
      { name: "description", content: "Explore NOVA, PHISHIELD and FoodRush." },
    ],
  }),
  component: WorkPage,
});
function WorkPage() {
  return (
    <main>
      <nav className="work-nav">
        <Link to="/">← Back to portfolio</Link>
      </nav>
      <ProjectCollection />
    </main>
  );
}
