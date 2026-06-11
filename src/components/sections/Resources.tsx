import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ArrowUpRight } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

export function Resources() {
  const t = useT();

  const resources = [
    {
      category: "Insights",
      title: t("AI Operating System cho SME Việt Nam", "AI Operating System for Vietnamese SMEs"),
      description: t(
        "Góc nhìn về cách AI trở thành lớp vận hành cốt lõi giúp doanh nghiệp giảm phụ thuộc vào quy trình thủ công.",
        "How AI becomes the core operating layer that frees businesses from manual processes."
      ),
    },
    {
      category: "Use Cases",
      title: t("Tự động hóa chăm sóc khách hàng đa kênh", "Automating omni-channel customer care"),
      description: t(
        "Cách hợp nhất Zalo OA, Facebook, TikTok và Website để tạo trải nghiệm khách hàng liền mạch.",
        "How to unify Zalo OA, Facebook, TikTok, and Web for a seamless customer experience."
      ),
    },
    {
      category: "Playbooks",
      title: t("Xây dựng luồng nuôi dưỡng lead bằng AI", "Building AI-driven lead-nurturing flows"),
      description: t(
        "Hướng dẫn thiết kế các kịch bản follow-up tự động dựa trên hành vi và trạng thái khách hàng.",
        "A playbook for designing automated follow-ups based on customer behavior and status."
      ),
    },
    {
      category: "Customer Stories",
      title: t(
        "Tăng tốc vận hành bán hàng với AI Voice Agent",
        "Scaling sales operations with the AI Voice Agent"
      ),
      description: t(
        "Câu chuyện ứng dụng AI Voice Agent tiếng Việt để mở rộng outbound sales mà không cần tăng mạnh nhân sự.",
        "How teams scale outbound sales with a Vietnamese AI Voice Agent — without adding headcount."
      ),
    },
    {
      category: "Video Demos",
      title: t("Demo nền tảng Hahlex trong 5 phút", "The Hahlex platform in 5 minutes"),
      description: t(
        "Xem cách doanh nghiệp có thể triển khai AI vào quy trình vận hành chỉ trong vài bước.",
        "See how teams roll AI into their operations in just a few steps."
      ),
    },
  ];

  const categories = [
    t("Tất cả", "All"),
    "Insights",
    "Use Cases",
    "Playbooks",
    "Customer Stories",
    "Video Demos",
  ];

  return (
    <section className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("Resource", "Resources")}
          title={t(
            "Tài nguyên dành cho doanh nghiệp Việt",
            "Resources for Vietnamese businesses"
          )}
          description={t(
            "Insight, playbook và câu chuyện thực tế giúp đội ngũ của bạn vận hành AI hiệu quả hơn.",
            "Insights, playbooks, and real stories to help your team get more out of AI."
          )}
        />

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap justify-center gap-2">
            {categories.map((c, i) => (
              <button
                key={c}
                className={
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition " +
                  (i === 0
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground/70 hover:border-sand/40 hover:text-foreground")
                }
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.05}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-sand/40 hover:shadow-elevated">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sand/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sand">
                    {r.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sand" />
                </div>
                <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight">
                  {r.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {r.description}
                </p>
                <button className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-sand">
                  {t("Xem thêm", "Read more")}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex justify-center">
            <a
              href="#demo"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background transition hover:bg-foreground/90"
            >
              {t("Khám phá tài nguyên", "Explore resources")}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
