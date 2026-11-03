import { createFileRoute } from "@tanstack/react-router";
import { AnalysisPage } from "@/features/stocksense/hub-pages";

export const Route = createFileRoute("/analysis")({
  head: () => ({ meta: [
    { title: "Stock Analysis | StockSense AI Hub" },
    { name: "description", content: "Run AI analysis on any stock." },
    { property: "og:title", content: "Stock Analysis | StockSense AI Hub" },
    { property: "og:description", content: "Run AI analysis on any stock." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AnalysisPage,
});
