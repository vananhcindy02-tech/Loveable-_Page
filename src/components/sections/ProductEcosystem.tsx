import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useContent, useT } from "@/i18n/LanguageProvider";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Inbox, Sparkles, BarChart3, Megaphone, Mic, Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const icons = [Inbox, Sparkles, BarChart3, Megaphone, Mic];

export function ProductEcosystem() {
  const [active, setActive] = useState(0);
  const content = useContent();
  const t = useT();
  const layers = content.product_layers;

  return (
    <section className="relative bg-gradient-warm py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("Hệ sinh thái sản phẩm", "Product ecosystem")}
          title={t(
            "5 lớp AI · Một hệ điều hành kinh doanh",
            "5 AI layers · one business operating system"
          )}
          description={t(
            "Mỗi lớp giải quyết một bài toán cụ thể của SME Việt — kết hợp lại tạo nên hệ thống vận hành tự động đầu cuối.",
            "Each layer solves a specific Vietnamese SME problem — combined, they form an end-to-end automated operating system."
          )}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="space-y-2.5">
              {layers.map((l, i) => {
                const Icon = icons[i];
                const isActive = active === i;
                return (
                  <button
                    key={l.layer}
                    onClick={() => setActive(i)}
                    className={cn(
                      "group relative w-full rounded-2xl border p-5 text-left transition-all",
                      isActive
                        ? "border-sand/40 bg-card shadow-elevated"
                        : "border-border bg-card/40 hover:border-sand/20 hover:bg-card"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition",
                          isActive ? "bg-sand text-ivory" : "bg-sand/10 text-sand"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                            Layer {l.layer} · {l.tag}
                          </span>
                          <ArrowRight
                            className={cn(
                              "h-4 w-4 transition-transform",
                              isActive ? "translate-x-0 text-sand" : "-translate-x-1 opacity-0"
                            )}
                          />
                        </div>
                        <h3 className="mt-1 text-lg font-semibold">{l.name}</h3>
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 overflow-hidden text-sm text-muted-foreground"
                            >
                              {l.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-border bg-card shadow-elevated"
              >
                <div className="border-b border-border p-5">
                  <p className="text-sm italic text-sand">{layers[active].pitch}</p>
                </div>
                <LayerVisual index={active} />
                <div className="grid grid-cols-1 gap-2.5 p-6 sm:grid-cols-2">
                  {layers[active].features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
                      <span className="text-foreground/80">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function LayerVisual({ index }: { index: number }) {
  const t = useT();

  const inboxRows = [
    {
      name: t("Nguyễn Thị Lan", "Nguyen Thi Lan"),
      channel: "Zalo",
      msg: t("Mình muốn đặt áo dài cưới, giá khoảng...", "I'd like to order a wedding ao dai — around what price..."),
      tag: t("HOT", "HOT"),
    },
    {
      name: t("Trần Minh Đức", "Tran Minh Duc"),
      channel: "Facebook",
      msg: t("Shop có ship Hà Nội không ạ? Cần gấp...", "Do you ship to Hanoi? I need it urgently..."),
      tag: t("MỚI", "NEW"),
    },
    {
      name: t("Lê Hoàng Anh", "Le Hoang Anh"),
      channel: "TikTok",
      msg: t("Giá sỉ 100 cái là bao nhiêu ạ?", "How much for a wholesale order of 100?"),
      tag: "",
    },
  ];

  if (index === 0) {
    return (
      <div className="space-y-3 bg-muted/30 p-6">
        <div className="grid grid-cols-5 gap-2">
          {[
            { v: "47", l: "Zalo OA" },
            { v: "38", l: "Facebook" },
            { v: "29", l: "TikTok" },
            { v: "14", l: "Web" },
            { v: "2.4s", l: t("Phản hồi TB", "Avg reply") },
          ].map((c) => (
            <div key={c.l} className="rounded-lg bg-card p-2.5 text-center">
              <div className="text-base font-bold">{c.v}</div>
              <div className="text-[10px] text-muted-foreground">{c.l}</div>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {inboxRows.map((r) => (
            <div key={r.name} className="flex items-center gap-3 rounded-xl bg-card p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sand/15 text-xs font-bold text-sand">
                {r.name[0]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium">{r.name}</span>
                  <span className="text-muted-foreground">· {r.channel}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground">{r.msg}</p>
              </div>
              {r.tag && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold",
                    r.tag === "HOT" ? "bg-sand text-ivory" : "bg-foreground/8 text-foreground"
                  )}
                >
                  {r.tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="space-y-3 bg-muted/30 p-6">
        <div className="rounded-xl bg-card p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sand text-sm font-bold text-ivory">NL</div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{t("Nguyễn Thị Lan", "Nguyen Thi Lan")}</div>
              <div className="text-[11px] text-muted-foreground">
                {t("Khách cũ · 3 đơn · 8.4M VNĐ", "Returning · 3 orders · 8.4M VND")}
              </div>
            </div>
            <div className="rounded-full bg-sand/15 px-2.5 py-1 text-xs font-bold text-sand">Score 92</div>
          </div>
        </div>
        <div className="rounded-xl border border-sand/20 bg-sand/5 p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-sand">
            <Sparkles className="h-3 w-3" /> {t("AI nhận xét", "AI notes")}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">
            {t(
              "Khách thường mua cuối tháng, ưa màu pastel, nhạy giá. Đề xuất: gửi báo giá kèm ưu đãi loyalty 15%.",
              "Buys end-of-month, prefers pastel tones, price-sensitive. Suggest: send quote with 15% loyalty offer."
            )}
          </p>
        </div>
        <div className="rounded-xl bg-card p-4">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t("Gợi ý reply", "Suggested reply")}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed">
            {t(
              "\"Dạ chào chị Lan! Shop đang có ưu đãi khách thân thiết - giảm 15% áo dài cưới. Em gửi báo giá nhé ạ ✨\"",
              "\"Hi Lan! We're running a loyalty promo — 15% off wedding ao dai. I'll send over a quote right away ✨\""
            )}
          </p>
          <div className="mt-3 flex gap-2">
            <button className="rounded-lg bg-foreground px-3 py-1.5 text-[11px] font-medium text-background">
              {t("Gửi ngay", "Send now")}
            </button>
            <button className="rounded-lg border border-border px-3 py-1.5 text-[11px] font-medium">
              {t("Sửa", "Edit")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="space-y-3 bg-muted/30 p-6">
        <div className="grid grid-cols-3 gap-2">
          {[
            { v: "2.1B", l: t("Doanh thu T5", "May revenue"), c: "+18%" },
            { v: "847", l: t("KH mới", "New customers"), c: "+34%" },
            { v: "67%", l: t("Tỷ lệ quay lại", "Repeat rate"), c: "+12%" },
          ].map((k) => (
            <div key={k.l} className="rounded-xl bg-card p-3">
              <div className="text-xl font-bold">{k.v}</div>
              <div className="text-[11px] text-muted-foreground">{k.l}</div>
              <div className="mt-1 text-[10px] font-semibold text-sand">{k.c}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-card p-4">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {t("Top khách hàng VIP (RFM)", "Top VIP customers (RFM)")}
          </div>
          <div className="mt-2 space-y-1.5">
            {(
              [
                [t("Nguyễn Thị Lan", "Nguyen Thi Lan"), "48.2M"],
                [t("Công ty ABC", "ABC Company"), "35.7M"],
                [t("Trần Minh Đức", "Tran Minh Duc"), "22.1M"],
              ] as const
            ).map(([n, v], i) => (
              <div key={n} className="flex items-center gap-3 text-xs">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sand/15 text-[10px] font-bold text-sand">{i + 1}</span>
                <span className="flex-1 font-medium">{n}</span>
                <span className="font-mono text-muted-foreground">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-sand/20 bg-sand/5 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-sand">
            <Sparkles className="h-3 w-3" /> {t("AI Insight hôm nay", "Today's AI insight")}
          </div>
          <p className="mt-1 text-xs">
            {t(
              "Nhóm \"Mẹ trẻ 25-34\" tăng 40% trong T5. Đề xuất tăng ngân sách quảng cáo tệp này.",
              "The \"Young moms 25–34\" cohort grew 40% in May. Suggest increasing ad spend for this audience."
            )}
          </p>
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="space-y-3 bg-muted/30 p-6">
        <div className="rounded-xl bg-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">
                {t("Campaign: Mẹ & Bé T5", "Campaign: Mom & Baby May")}
              </div>
              <div className="text-[11px] text-muted-foreground">
                {t("Segment: 2,847 khách", "Segment: 2,847 customers")}
              </div>
            </div>
            <span className="rounded-full bg-sand/15 px-2.5 py-1 text-[10px] font-bold text-sand">LIVE</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div><div className="text-base font-bold">8.4%</div><div className="text-[10px] text-muted-foreground">CTR</div></div>
            <div><div className="text-base font-bold text-sand">320%</div><div className="text-[10px] text-muted-foreground">ROI</div></div>
            <div><div className="text-base font-bold">68%</div><div className="text-[10px] text-muted-foreground">{t("Ngân sách", "Budget")}</div></div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[68%] rounded-full bg-gradient-sand" />
          </div>
        </div>
        <div className="rounded-xl border border-sand/20 bg-sand/5 p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-sand">
            <Sparkles className="h-3 w-3" /> {t("AI đề xuất segment mới", "AI suggests a new segment")}
          </div>
          <p className="mt-1.5 text-xs">
            {t(
              "\"Nam 28-45, TP.HCM, quan tâm thời trang công sở\" - 1,234 khách chưa được tiếp cận",
              "\"Men 28–45, Ho Chi Minh City, interested in office wear\" — 1,234 untapped customers"
            )}
          </p>
          <button className="mt-3 rounded-lg bg-foreground px-3 py-1.5 text-[11px] font-medium text-background">
            {t("+ Tạo campaign", "+ Create campaign")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-charcoal p-6 text-ivory">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
          </span>
          <span className="text-xs font-semibold">LIVE · 00:02:34</span>
        </div>
        <span className="text-[10px] text-ivory/60">
          {t("AI Voice \"Nam\" → Trần Văn Bình", "AI Voice \"Southern\" → Tran Van Binh")}
        </span>
      </div>
      <div className="mt-4 flex h-14 items-end justify-center gap-1">
        {Array.from({ length: 38 }).map((_, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full bg-ivory animate-wave"
            style={{ height: `${20 + ((i * 23) % 80)}%`, animationDelay: `${(i % 8) * 0.07}s` }}
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <div className="rounded-xl bg-ivory/5 p-3 text-xs">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-sand">AI</div>
          <p className="mt-1">
            {t(
              "\"Dạ anh Bình ơi, em gọi từ shop Thời Trang Mây, anh có tiện nghe máy không ạ?\"",
              "\"Hi Mr. Binh, I'm calling from May Fashion — do you have a moment to chat?\""
            )}
          </p>
        </div>
        <div className="ml-8 rounded-xl bg-ivory/10 p-3 text-xs">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-ivory/60">
            {t("KH", "Customer")}
          </div>
          <p className="mt-1">{t("\"Ừ, nói đi em\"", "\"Sure, go ahead\"")}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {(
          [
            ["847", t("Cuộc gọi/ngày", "Calls/day")],
            ["23%", t("Chuyển đổi", "Conversion")],
            ["1/10", t("Chi phí vs nhân sự", "Cost vs. headcount")],
          ] as const
        ).map(([v, l]) => (
          <div key={l} className="rounded-lg border border-ivory/10 p-2.5 text-center">
            <div className="text-base font-bold">{v}</div>
            <div className="text-[10px] text-ivory/60">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
