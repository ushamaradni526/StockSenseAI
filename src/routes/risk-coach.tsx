import { createFileRoute } from "@tanstack/react-router";
import { RiskCoachPage } from "@/features/stocksense/risk-coach";

export const Route = createFileRoute("/risk-coach")({
  head: () => ({ meta: [
    { title: "AI Risk Coach | StockSense AI" },
    { name: "description", content: "AI review of your positions and journal to spot recurring risk patterns." },
    { property: "og:title", content: "AI Risk Coach | StockSense AI" },
    { property: "og:description", content: "AI review of your positions and journal to spot recurring risk patterns." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: RiskCoachPage,
});
