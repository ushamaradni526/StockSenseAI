import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/stocksense/pages";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [
    { title: "Profile | StockSense AI" },
    { name: "description", content: "View your StockSense AI account and trial details." },
    { property: "og:title", content: "Profile | StockSense AI" },
    { property: "og:description", content: "View your StockSense AI account and trial details." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProfilePage,
});
