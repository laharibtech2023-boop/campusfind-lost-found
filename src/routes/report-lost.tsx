import { createFileRoute } from "@tanstack/react-router";
import { ReportForm } from "@/components/report-form";

export const Route = createFileRoute("/report-lost")({
  head: () => ({ meta: [
    { title: "Report a lost item — CampusFind" },
    { name: "description", content: "Tell your campus community what went missing so they can help bring it back." },
    { property: "og:title", content: "Report a lost item — CampusFind" },
    { property: "og:description", content: "Tell your campus community what went missing so they can help bring it back." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => <ReportForm status="lost" />,
});