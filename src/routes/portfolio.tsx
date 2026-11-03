import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/features/stocksense/hub-pages";

export const Route = createFileRoute("/portfolio")({
  head: () => ({ meta: [
    { title: "Portfolio | StockSense AI Hub" },
    { name: "description", content: "Capital, open positions and live P&L." },
    { property: "og:title", content: "Portfolio | StockSense AI Hub" },
    { property: "og:description", content: "Capital, open positions and live P&L." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PortfolioPage,
});
