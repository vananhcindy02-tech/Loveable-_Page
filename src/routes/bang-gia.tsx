import { createFileRoute } from "@tanstack/react-router";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/bang-gia")({
  head: () => ({
    meta: [
      { title: "Bảng giá — Starter, Growth, Enterprise · hah.ai" },
      { name: "description", content: "Bảng giá hah.ai: Starter từ 2.9M/tháng, Growth 7.9M/tháng, Enterprise tuỳ chỉnh. Dùng thử miễn phí 14 ngày." },
      { property: "og:title", content: "Bảng giá hah.ai — Minh bạch, không phí ẩn" },
      { property: "og:description", content: "3 gói cho mọi quy mô SME Việt Nam. Huỷ bất kỳ lúc nào." },
    ],
  }),
  component: () => (
    <div className="pt-20">
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </div>
  ),
});
