import { createFileRoute } from "@tanstack/react-router";
import { Resources } from "@/components/sections/Resources";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/resource")({
  head: () => ({
    meta: [
      { title: "Resource — Hahlex" },
      { name: "description", content: "Insights, use cases, playbooks và câu chuyện khách hàng về AI vận hành cho SME Việt." },
      { property: "og:title", content: "Resource — Hahlex" },
      { property: "og:description", content: "Thư viện tài nguyên về AI Operating Layer cho doanh nghiệp Việt Nam." },
    ],
  }),
  component: () => (
    <div className="pt-20">
      <Resources />
      <FinalCTA />
    </div>
  ),
});
