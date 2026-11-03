import { createFileRoute } from "@tanstack/react-router";
import { AuthScreen } from "@/features/stocksense/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [
    { title: "Login | StockSense AI Hub" },
    { name: "description", content: "Access your StockSense AI Hub trading workspace." },
    { property: "og:title", content: "Login | StockSense AI Hub" },
    { property: "og:description", content: "Access your StockSense AI Hub trading workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <AuthScreen mode="login" />,
});
