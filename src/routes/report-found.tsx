import { createFileRoute } from "@tanstack/react-router";
import { ReportForm } from "@/components/report-form";

export const Route = createFileRoute("/report-found")({
  head: () => ({ meta: [
    { title: "Report a found item — CampusFind" },
    { name: "description", content: "Post a found item and help reunite it with someone on campus." },
    { property: "og:title", content: "Report a found item — CampusFind" },
    { property: "og:description", content: "Post a found item and help reunite it with someone on campus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <ReportForm status="found" />,
});