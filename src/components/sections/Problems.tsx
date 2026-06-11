import { useContent } from "@/i18n/LanguageProvider";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import {
  MessagesSquare,
  LineChart,
  Workflow,
  PhoneCall,
  Sparkles,
  Server,
} from "lucide-react";

const icons = [MessagesSquare, LineChart, Workflow, PhoneCall, Sparkles, Server];

export function Problems() {
  const content = useContent();
  const p = content.problems;
  return (
    <section className="py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={p.eyebrow} title={p.title} description={p.description} />
        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.items.map((item, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Reveal key={item.title} delay={(i % 3) * 0.06}>
                <article className="group relative h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sand/40 hover:shadow-elevated">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sand/10 text-sand transition group-hover:bg-sand group-hover:text-ivory">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
