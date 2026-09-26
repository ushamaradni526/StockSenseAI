import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Dashboard | StockSense AI" },
    { name: "description", content: "Market overview and AI-powered paper trading dashboard." },
    { property: "og:title", content: "Dashboard | StockSense AI" },
    { property: "og:description", content: "Market overview and AI-powered paper trading dashboard." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DashboardPage,
});
