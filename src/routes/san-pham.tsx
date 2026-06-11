import { createFileRoute } from "@tanstack/react-router";
import { ProductEcosystem } from "@/components/sections/ProductEcosystem";
import { VoiceAgent } from "@/components/sections/VoiceAgent";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/san-pham")({
  head: () => ({
    meta: [
      { title: "Sản phẩm — Hahlex" },
      { name: "description", content: "5 lớp AI vận hành: Omni Inbox, AI Sales, BI Dashboard, AI Marketing, AI Voice — dành riêng cho SME Việt." },
      { property: "og:title", content: "Sản phẩm — Hahlex" },
      { property: "og:description", content: "Hệ sinh thái 5 lớp AI cho doanh nghiệp Việt Nam." },
    ],
  }),
  component: () => (
    <div className="pt-20">
      <ProductEcosystem />
      <VoiceAgent />
      <FinalCTA />
    </div>
  ),
});
