import { useContent, useT } from "@/i18n/LanguageProvider";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { Quote } from "lucide-react";

export function Testimonials() {
  const content = useContent();
  const t = useT();
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("Khách hàng", "Customers")}
          title={t(
            "SME Việt đang vận hành cùng hah.ai",
            "Vietnamese SMEs run on hah.ai"
          )}
          description={t(
            "Từ shop online đến công ty bảo hiểm — AI Operating Infrastructure giúp họ bán hàng nhanh hơn, giữ khách lâu hơn.",
            "From online shops to insurance companies — our AI Operating Infrastructure helps them sell faster and retain customers longer."
          )}
        />
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {content.testimonials.map((tm, i) => (
            <Reveal key={tm.author} delay={i * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft">
                <Quote className="h-6 w-6 text-sand/50" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">{tm.quote}</p>
                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-semibold">{tm.author}</div>
                  <div className="text-xs text-muted-foreground">{tm.business}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
