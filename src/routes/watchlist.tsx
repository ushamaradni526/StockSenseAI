import { createFileRoute } from "@tanstack/react-router";
import { WatchlistPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/watchlist")({
  head: () => ({ meta: [
    { title: "Watchlist | StockSense AI" },
    { name: "description", content: "Search stocks and explore Nifty 50 and budget opportunities." },
    { property: "og:title", content: "Watchlist | StockSense AI" },
    { property: "og:description", content: "Search stocks and explore Nifty 50 and budget opportunities." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: WatchlistPage,
});
