import { useContent, useT } from "@/i18n/LanguageProvider";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function FinalCTA() {
  const content = useContent();
  const t = useT();
  const c = content.cta;
  return (
    <section id="demo" className="relative isolate overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
      <div className="absolute inset-0 -z-10 opacity-40">
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-sand/30 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sand/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-balance text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            {c.title}
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-ivory/70">{c.description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button size="lg" className="h-12 rounded-full bg-ivory px-6 text-charcoal hover:bg-ivory/90">
              {c.actions[0].label} <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-ivory/25 bg-transparent px-6 text-ivory hover:bg-ivory/10 hover:text-ivory"
            >
              <Calendar className="h-4 w-4" /> {c.actions[1].label}
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 text-xs text-ivory/50">{c.note}</p>
        </Reveal>
      </div>
      {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
      <span className="hidden">{t("", "")}</span>
    </section>
  );
}
