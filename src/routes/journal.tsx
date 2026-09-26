import { createFileRoute } from "@tanstack/react-router";
import { JournalPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [
    { title: "Journal | StockSense AI" },
    { name: "description", content: "Signal and trade history with weekly and monthly statistics." },
    { property: "og:title", content: "Journal | StockSense AI" },
    { property: "og:description", content: "Signal and trade history with weekly and monthly statistics." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: JournalPage,
});
