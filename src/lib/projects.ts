export const projects = [
  {
    slug: "nova",
    title: "NOVA",
    subtitle: "Fashion e-commerce platform",
    screenshotPath: "/projects/nova.jpg",
    alt: "NOVA streetwear storefront",
    problem:
      "A slow catalog request delayed browsing. Products without a usable photo also showed up in search.",
    solution:
      "I shared concurrent catalog requests and applied one photo rule across the shop, search and product pages. Staff can still see the full inventory.",
    stack: ["React", "TypeScript", "Django REST Framework", "PostgreSQL", "Cloudinary"],
    liveUrl: "https://nova-fashion-house.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/NOVA",
    path: "/work/nova",
    metric: "60-second public cache",
    proof: "Catalog tests",
    source: "fa60fafb22e1df0fc3f467735097f50d28697d86/tests/catalog.test.mjs",
  },
  {
    slug: "foodrush",
    title: "FoodRush",
    subtitle: "Food delivery platform",
    screenshotPath: "/projects/foodrush.jpg",
    alt: "FoodRush restaurant discovery page",
    problem:
      "A customer, restaurant owner and delivery partner need different controls for the same order.",
    solution:
      "I built role-specific views around a shared Django order record. A customer can place a demo order and follow its progress without making a payment.",
    stack: ["React", "TypeScript", "Python", "Django REST Framework", "PostgreSQL"],
    liveUrl: "https://food-rush-mu.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/FoodRush",
    path: "/work/foodrush",
    metric: "100 local tests passed",
    proof: "QA report",
    source: "b1e45d5755f2d68a33ae22c87ec60fbb29570ba9/docs/QA_REPORT.md",
  },
  {
    slug: "phishield",
    title: "PHISHIELD",
    subtitle: "Machine learning for phishing detection",
    screenshotPath: "/projects/phishield.jpg",
    alt: "PHISHIELD URL scanner and scan form",
    problem:
      "After someone edits a URL, a delayed response can show a verdict for the previous address.",
    solution:
      "I clear the old verdict when the input changes, ignore late responses and show a retry option if the prediction service fails.",
    stack: ["Python", "Flask", "Scikit-learn", "React", "TypeScript"],
    liveUrl: "https://phishield-gamma.vercel.app/",
    githubUrl: "https://github.com/abhinavas-10/PHISHIELD",
    path: "/work/phishield",
    metric: "15-second request timeout",
    proof: "API client",
    source: "b1bae9c00ecf33bd3a65e91a42b0e15b1c4e1473/src/lib/predict-api.ts",
  },
] as const;
export type ProjectInfo = (typeof projects)[number];
