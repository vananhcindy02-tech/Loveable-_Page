import { useContent, useT } from "@/i18n/LanguageProvider";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pricing() {
  const content = useContent();
  const t = useT();
  return (
    <section className="bg-gradient-warm py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("Bảng giá", "Pricing")}
          title={t(
            "Minh bạch · Không phí ẩn · Huỷ bất kỳ lúc nào",
            "Transparent · No hidden fees · Cancel anytime"
          )}
          description={t(
            "Bắt đầu miễn phí 14 ngày. Không cần thẻ tín dụng.",
            "Start with a 14-day free trial. No credit card required."
          )}
        />

        <div className="mt-16 grid items-stretch gap-5 md:grid-cols-3">
          {content.pricing.map((p, i) => (
            <Reveal key={p.plan} delay={i * 0.06}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-7 transition",
                  p.is_featured
                    ? "border-sand/40 bg-card shadow-glow md:-translate-y-2"
                    : "border-border bg-card/60 shadow-soft hover:bg-card"
                )}
              >
                {p.is_featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-foreground px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-background">
                    <Sparkles className="h-3 w-3 text-sand" />{" "}
                    {t("Phổ biến nhất", "Most popular")}
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.plan}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">{p.price.split(" ")[0]}</span>
                  {p.price.includes("/") && (
                    <span className="text-sm text-muted-foreground">/{p.price.split("/")[1]}</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <Button
                  className={cn(
                    "mt-6 h-11 rounded-full",
                    p.is_featured
                      ? "bg-foreground text-background hover:bg-foreground/90"
                      : "bg-transparent text-foreground border border-foreground/15 hover:bg-foreground/5"
                  )}
                >
                  {p.plan === "Enterprise"
                    ? t("Liên hệ sales", "Contact sales")
                    : t("Dùng thử miễn phí", "Start free trial")}
                </Button>
                <ul className="mt-7 space-y-3 border-t border-border pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
