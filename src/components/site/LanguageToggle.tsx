import { useLang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  const base = "text-xs font-semibold tracking-wider transition-colors";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang("vi")}
        aria-pressed={lang === "vi"}
        className={cn(base, lang === "vi" ? "text-foreground" : "text-foreground/50 hover:text-foreground/80")}
      >
        VI
      </button>
      <span className="text-foreground/30">|</span>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(base, lang === "en" ? "text-foreground" : "text-foreground/50 hover:text-foreground/80")}
      >
        EN
      </button>
    </div>
  );
}
