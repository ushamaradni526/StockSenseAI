import { createFileRoute } from "@tanstack/react-router";
import { SettingsPage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [
    { title: "Settings | StockSense AI" },
    { name: "description", content: "Scan confidence, auto scan, and alert preferences." },
    { property: "og:title", content: "Settings | StockSense AI" },
    { property: "og:description", content: "Scan confidence, auto scan, and alert preferences." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SettingsPage,
});
