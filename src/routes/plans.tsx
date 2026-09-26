import { createFileRoute } from "@tanstack/react-router";
import { PlansPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/plans")({
  head: () => ({ meta: [
    { title: "Pass Plans | StockSense AI" },
    { name: "description", content: "Browse StockSense AI pass plans and trial status." },
    { property: "og:title", content: "Pass Plans | StockSense AI" },
    { property: "og:description", content: "Browse StockSense AI pass plans and trial status." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PlansPage,
});
