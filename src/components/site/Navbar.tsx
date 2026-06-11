import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logo from "@/assets/hah-logo.png";
import { useT } from "@/i18n/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const t = useT();

  const links = [
    { to: "/", label: t("Trang chủ", "Home") },
    { to: "/san-pham", label: t("Sản phẩm", "Products") },
    { to: "/bang-gia", label: t("Bảng giá", "Pricing") },
    { to: "/resource", label: t("Resource", "Resources") },
    { to: "/about", label: t("About", "About") },
    { to: "/faq", label: t("FAQ", "FAQ") },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-border/60" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <img src={logo} alt="hah.ai" width={32} height={32} className="h-8 w-8" />
          <span className="text-lg">hah.ai</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "!text-foreground bg-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:inline-flex" />
          <Button
            asChild
            size="sm"
            className="hidden bg-foreground text-background hover:bg-foreground/90 sm:inline-flex"
          >
            <a href="#demo">{t("Đặt lịch Demo", "Book a Demo")}</a>
          </Button>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-border/60 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent"
                activeProps={{ className: "!text-foreground bg-accent" }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between gap-2">
              <LanguageToggle />
              <Button asChild className="bg-foreground text-background">
                <a href="#demo">{t("Đặt lịch Demo", "Book a Demo")}</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
