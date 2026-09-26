import { createFileRoute } from "@tanstack/react-router";
import { PaperPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/paper-trading")({
  head: () => ({ meta: [
    { title: "Paper Trading | StockSense AI" },
    { name: "description", content: "Place simulated orders and manage paper positions." },
    { property: "og:title", content: "Paper Trading | StockSense AI" },
    { property: "og:description", content: "Place simulated orders and manage paper positions." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PaperPage,
});
