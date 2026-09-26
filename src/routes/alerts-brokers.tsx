import { createFileRoute } from "@tanstack/react-router";
import { AlertsPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/alerts-brokers")({
  head: () => ({ meta: [
    { title: "Alerts & Brokers | StockSense AI" },
    { name: "description", content: "Manage notifications and view broker partner status." },
    { property: "og:title", content: "Alerts & Brokers | StockSense AI" },
    { property: "og:description", content: "Manage notifications and view broker partner status." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AlertsPage,
});
