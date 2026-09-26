import { createFileRoute } from "@tanstack/react-router";
import { SignalsPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/signals")({
  head: () => ({ meta: [
    { title: "AI Signals | StockSense AI" },
    { name: "description", content: "Live scan results, technical analysis, and signal guards." },
    { property: "og:title", content: "AI Signals | StockSense AI" },
    { property: "og:description", content: "Live scan results, technical analysis, and signal guards." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SignalsPage,
});
