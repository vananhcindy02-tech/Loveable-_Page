import { useContent } from "@/i18n/LanguageProvider";
import { Facebook, Linkedin, Youtube, Github } from "lucide-react";
import logo from "@/assets/hah-logo.png";

export function Footer() {
  const content = useContent();
  const f = content.footer;
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2 font-bold">
              <img src={logo} alt="hah.ai" width={32} height={32} className="h-8 w-8" />
              <span className="text-lg">hah.ai</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ivory/60">{f.description}</p>
            <div className="mt-6 flex gap-3">
              {[Facebook, Linkedin, Youtube, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-ivory/40 hover:text-ivory"
                  aria-label="social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {f.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-ivory">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-ivory/60 transition hover:text-ivory">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory/50">{f.copyright}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ivory/60">
            {f.legal_links.map((l) => (
              <a key={l} href="#" className="hover:text-ivory">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
