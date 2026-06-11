import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useT } from "@/i18n/LanguageProvider";

export function Hero() {
  const t = useT();
  return (
    <section className="relative isolate flex min-h-[92vh] items-center justify-center overflow-hidden bg-background px-6 pt-28 pb-20">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl"
        >
          {t("Kiến tạo hệ điều hành ", "Building the ")}
          <br className="hidden sm:block" />
          <span className="text-sand">AI</span>{" "}
          {t("cho ", "operating system for ")}
          <span className="text-sand">
            {t("doanh nghiệp Việt Nam", "Vietnamese businesses")}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-pretty text-lg font-light leading-relaxed text-muted-foreground sm:text-xl"
        >
          {t(
            "Giúp thương hiệu của bạn trở thành đối tác phục vụ khách hàng hiệu quả với sự tích hợp của AI.",
            "Turn your brand into a high-performance customer partner — powered end to end by AI."
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-foreground px-8 text-background transition-colors hover:bg-foreground/90"
          >
            <a href="#demo">{t("Đặt lịch Demo", "Book a Demo")}</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
