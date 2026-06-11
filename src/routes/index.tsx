import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hahlex — AI Operating Infrastructure cho doanh nghiệp Việt" },
      { name: "description", content: "Hạ tầng AI vận hành toàn diện cho SME Việt Nam: hợp nhất kênh giao tiếp, AI Voice tiếng Việt, marketing automation và dashboard insight." },
      { property: "og:title", content: "Hahlex — AI Operating Infrastructure" },
      { property: "og:description", content: "Hạ tầng AI cho doanh nghiệp Việt — vận hành hiệu quả, tự động và thông minh hơn." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
