import { createFileRoute } from "@tanstack/react-router";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Câu hỏi thường gặp · hah.ai" },
      { name: "description", content: "Tất cả câu hỏi về hah.ai: tích hợp Zalo, AI Voice tiếng Việt, bảo mật dữ liệu, dùng thử miễn phí." },
      { property: "og:title", content: "FAQ · hah.ai" },
      { property: "og:description", content: "Câu hỏi thường gặp về AI Operating Infrastructure cho SME Việt." },
    ],
  }),
  component: () => (
    <div className="pt-20">
      <FAQ />
      <FinalCTA />
    </div>
  ),
});
