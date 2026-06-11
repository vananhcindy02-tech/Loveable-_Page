import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import { useT } from "@/i18n/LanguageProvider";
import orbsImg from "@/assets/about-orbs.jpg";
import cindyImg from "@/assets/team/cindy.jpg";
import jasonImg from "@/assets/team/jason.jpg";
import uzairImg from "@/assets/team/uzair.jpg";
import srajalImg from "@/assets/team/srajal.jpg";
import adarshImg from "@/assets/team/adarsh.jpg";

export function About() {
  const t = useT();

  const team = [
    { name: "Cindy Anh", role: t("Co-Founder, CEO", "Co-Founder, CEO"), photo: cindyImg },
    { name: "Jason Chen", role: t("Co-Founder, CTO", "Co-Founder, CTO"), photo: jasonImg },
    { name: "Adarsh Saini", role: t("CTO", "CTO"), photo: adarshImg },
    { name: "Uzair Javaid", role: t("Founder Betterdata, Cố vấn", "Founder of Betterdata, Advisor"), photo: uzairImg },
    { name: "Srajal Argawal", role: t("Kỹ sư AI", "AI Engineer"), photo: srajalImg },
  ];

  const bullets = [
    t("Bộ não AI bản địa hiểu tiếng Việt", "Native AI brain that understands Vietnamese"),
    t("5 lớp vận hành tích hợp", "5 integrated operating layers"),
    t("Native với Zalo, Facebook, TikTok", "Native to Zalo, Facebook, TikTok"),
    t("Dành riêng cho SME Việt Nam", "Purpose-built for Vietnamese SMEs"),
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-[#0a0a0b] text-white">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <img
            src={orbsImg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0a0a0b]" />
        </div>

        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl grid-cols-1 gap-16 px-4 py-28 sm:px-6 sm:py-36 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <div>
              <h2 className="text-2xl font-light tracking-tight text-white/70 sm:text-3xl">
                {t("About us", "About us")}
              </h2>
              <h1 className="mt-8 text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl xl:text-[88px]">
                {t(
                  "Chúng tôi tin rằng mỗi cuộc trò chuyện đều quan trọng",
                  "We believe every conversation matters"
                )}
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-40">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
              {t(
                "Hahlex xây dựng hạ tầng AI giúp doanh nghiệp Việt vận hành tự động — giao tiếp tự nhiên với khách hàng ở quy mô lớn, với tốc độ, hiệu quả và sự thấu hiểu bản địa.",
                "Hahlex builds the AI infrastructure that lets Vietnamese businesses run on autopilot — talking to customers naturally at scale, with the speed, efficiency, and local nuance they expect."
              )}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0a0a0b] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                {t(
                  "Hahlex bắt đầu từ một quan sát đơn giản",
                  "Hahlex started with a simple observation"
                )}
              </h2>
            </div>
            <div className="space-y-6 text-[17px] leading-relaxed text-white/70 lg:col-span-7">
              <p>
                {t(
                  "AI nên trở thành lớp vận hành cốt lõi cho doanh nghiệp hiện đại tại Việt Nam — không phải một công cụ rời rạc, mà là một hạ tầng thống nhất.",
                  "AI should be the core operating layer for modern Vietnamese businesses — not another disconnected tool, but a unified infrastructure."
                )}
              </p>
              <p>
                {t(
                  "Chúng tôi phát triển hạ tầng AI có khả năng giao tiếp tự nhiên, giúp doanh nghiệp mở rộng vận hành mà không phụ thuộc vào đội ngũ cồng kềnh, đồng thời vẫn đảm bảo trải nghiệm khách hàng nhất quán ở quy mô lớn.",
                  "We build conversational AI infrastructure that lets companies scale operations without scaling headcount — and still deliver a consistent customer experience at volume."
                )}
              </p>
              <ul className="grid gap-3 pt-4 sm:grid-cols-2">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white/85 backdrop-blur"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/30 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t("Đội ngũ", "Team")}
            title={t("Về đội ngũ của chúng tôi", "Meet the team")}
            description={t(
              "Một nhóm nhỏ những người tin rằng AI nên phục vụ doanh nghiệp Việt một cách thực tế và bền vững.",
              "A small team that believes AI should serve Vietnamese businesses in practical, sustainable ways."
            )}
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-sand/40 hover:shadow-elevated">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
                    <img
                      src={m.photo}
                      alt={`${m.name} — ${m.role}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold tracking-tight">{m.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
