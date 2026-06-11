import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { Phone, Mic, Languages, Clock } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

export function VoiceAgent() {
  const t = useT();

  const features = [
    {
      icon: Languages,
      tt: t("Tiếng Việt tự nhiên", "Natural Vietnamese"),
      d: t(
        "3 giọng Bắc / Trung / Nam, hơn 60% khách không nhận ra đang nói chuyện với AI.",
        "Three regional accents — Northern, Central, Southern. Over 60% of customers don't realize they're talking to an AI."
      ),
    },
    {
      icon: Phone,
      tt: t("Inbound + Outbound 24/7", "Inbound + Outbound 24/7"),
      d: t(
        "Tích hợp Zalo Gọi, số điện thoại Việt Nam. Xử lý hàng nghìn cuộc đồng thời.",
        "Zalo Call integration with Vietnamese phone numbers. Handles thousands of concurrent calls."
      ),
    },
    {
      icon: Mic,
      tt: t("Ghi âm & phân tích chất lượng", "Recording & quality analysis"),
      d: t(
        "Tự động transcript, đo sentiment, phát hiện cơ hội upsell.",
        "Automatic transcripts, sentiment scoring, and upsell-opportunity detection."
      ),
    },
    {
      icon: Clock,
      tt: t("ROI rõ ràng", "Clear ROI"),
      d: t(
        "Chi phí bằng 1/10 đội telesales, tỷ lệ chuyển đổi trung bình 23%.",
        "One-tenth the cost of a telesales team, with an average 23% conversion rate."
      ),
    },
  ];

  return (
    <section className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="AI Voice Agent"
          title={t(
            "Telesales AI nói tiếng Việt — 3 giọng vùng miền",
            "AI Telesales in Vietnamese — three regional accents"
          )}
          description={t(
            "Thay thế call center, hoạt động 24/7, chi phí bằng 1/10 nhân sự. Tích hợp Zalo Gọi và số điện thoại Việt Nam.",
            "Replaces a call center, runs 24/7, costs a tenth of headcount. Integrated with Zalo Call and Vietnamese phone numbers."
          )}
          invert
        />

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-3xl border border-ivory/10 bg-ivory/5 p-6 backdrop-blur sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                  </span>
                  <span className="text-sm font-semibold">LIVE · 00:02:34</span>
                </div>
                <div className="rounded-full bg-sand/20 px-3 py-1 text-xs font-medium text-sand">
                  {t("Giọng Nam", "Southern voice")}
                </div>
              </div>

              <div className="mt-6 flex h-20 items-end justify-center gap-1">
                {Array.from({ length: 56 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-sand to-ivory animate-wave"
                    style={{
                      height: `${15 + ((i * 19) % 85)}%`,
                      animationDelay: `${(i % 10) * 0.06}s`,
                    }}
                  />
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <div className="rounded-2xl bg-ivory/8 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sand">AI</div>
                  <p className="mt-1 text-sm">
                    {t(
                      "\"Dạ anh Bình ơi, em gọi từ shop Thời Trang Mây, anh có tiện nghe máy không ạ?\"",
                      "\"Hi Mr. Binh, I'm calling from May Fashion — do you have a moment to chat?\""
                    )}
                  </p>
                </div>
                <div className="ml-10 rounded-2xl bg-ivory/12 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-ivory/60">
                    {t("Khách hàng", "Customer")}
                  </div>
                  <p className="mt-1 text-sm">
                    {t("\"Ừ, nói đi em\"", "\"Sure, go ahead\"")}
                  </p>
                </div>
                <div className="rounded-2xl bg-ivory/8 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sand">AI</div>
                  <p className="mt-1 text-sm">
                    {t(
                      "\"Dạ tuần này shop có sale 30% áo sơ mi công sở, em xin phép tư vấn cho anh ạ...\"",
                      "\"This week we have 30% off office shirts — mind if I share a few options?\""
                    )}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              {features.map((f) => (
                <div
                  key={f.tt}
                  className="rounded-2xl border border-ivory/10 bg-ivory/5 p-5 backdrop-blur transition hover:border-sand/30"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-ivory">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{f.tt}</h3>
                      <p className="mt-1 text-sm text-ivory/70">{f.d}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
