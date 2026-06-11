import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Hahlex" },
      { name: "description", content: "Hahlex xây dựng hạ tầng AI vận hành cho doanh nghiệp Việt — tự nhiên, hiệu quả và mở rộng được." },
      { property: "og:title", content: "About Hahlex" },
      { property: "og:description", content: "Đội ngũ Hahlex và tầm nhìn về AI Operating Layer cho SME Việt Nam." },
    ],
  }),
  component: () => (
    <div className="pt-20">
      <About />
      <FinalCTA />
    </div>
  ),
});
