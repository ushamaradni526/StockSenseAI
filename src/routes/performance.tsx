import { createFileRoute } from "@tanstack/react-router";
import { PerformancePage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/performance")({
  head: () => ({ meta: [
    { title: "Performance | StockSense AI" },
    { name: "description", content: "Portfolio performance, orders, and completed trades." },
    { property: "og:title", content: "Performance | StockSense AI" },
    { property: "og:description", content: "Portfolio performance, orders, and completed trades." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PerformancePage,
});
