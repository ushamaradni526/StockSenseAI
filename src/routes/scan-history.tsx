import { createFileRoute } from "@tanstack/react-router";
import { ScanHistoryPage } from "@/features/stocksense/hub-pages";

export const Route = createFileRoute("/scan-history")({
  head: () => ({ meta: [
    { title: "Scan History | StockSense AI Hub" },
    { name: "description", content: "Browse signals from past AI scans." },
    { property: "og:title", content: "Scan History | StockSense AI Hub" },
    { property: "og:description", content: "Browse signals from past AI scans." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ScanHistoryPage,
});
