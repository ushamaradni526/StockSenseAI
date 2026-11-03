import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/features/stocksense/auth";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [
    { title: "Forgot | StockSense AI Hub" },
    { name: "description", content: "Access your StockSense AI Hub trading workspace." },
    { property: "og:title", content: "Forgot | StockSense AI Hub" },
    { property: "og:description", content: "Access your StockSense AI Hub trading workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <AuthScreen mode="forgot" />,
});
