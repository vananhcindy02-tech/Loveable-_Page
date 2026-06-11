import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { LanguageProvider, useT } from "@/i18n/LanguageProvider";

const SITE_TITLE = "hah.ai — AI Operating Infrastructure cho SME Việt Nam";
const SITE_DESC =
  "5 lớp AI giúp SME Việt bán hàng nhanh hơn, giữ khách tốt hơn: Omni Inbox, AI Sales, BI Dashboard, AI Marketing, AI Voice Agent tiếng Việt.";

const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "hah.ai",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: SITE_DESC,
  offers: [
    { "@type": "Offer", name: "Starter", price: "2900000", priceCurrency: "VND" },
    { "@type": "Offer", name: "Growth", price: "7900000", priceCurrency: "VND" },
    { "@type": "Offer", name: "Enterprise", price: "0", priceCurrency: "VND" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", ratingCount: "512" },
});

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">
          {t("Không tìm thấy trang", "Page not found")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            "Trang bạn truy cập không tồn tại hoặc đã được di chuyển.",
            "The page you're looking for doesn't exist or has been moved."
          )}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:bg-foreground/90"
          >
            {t("Về trang chủ", "Back to home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const t = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">{t("Có lỗi xảy ra", "Something went wrong")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("Vui lòng thử lại hoặc về trang chủ.", "Please try again or return to the home page.")}
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-foreground px-4 py-2 text-sm text-background"
          >
            {t("Thử lại", "Try again")}
          </button>
          <a href="/" className="rounded-full border border-border px-4 py-2 text-sm">
            {t("Về trang chủ", "Back to home")}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { name: "author", content: "hah.ai" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "vi_VN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
      { name: "theme-color", content: "#050403" },
      { title: "Lovable App" },
      { property: "og:title", content: "Lovable App" },
      { name: "twitter:title", content: "Lovable App" },
      { name: "description", content: "VietAI OS is an AI Operating Infrastructure ecosystem for Vietnamese SMEs." },
      { property: "og:description", content: "VietAI OS is an AI Operating Infrastructure ecosystem for Vietnamese SMEs." },
      { name: "twitter:description", content: "VietAI OS is an AI Operating Infrastructure ecosystem for Vietnamese SMEs." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b7456a98-575e-42d5-94bb-77bff42c5242/id-preview-e9c103c1--5a71d2af-4721-43ba-9dd5-7590a0ed75ef.lovable.app-1778512455327.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/b7456a98-575e-42d5-94bb-77bff42c5242/id-preview-e9c103c1--5a71d2af-4721-43ba-9dd5-7590a0ed75ef.lovable.app-1778512455327.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap",
      },
    ],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => (
    <LanguageProvider>
      <NotFoundComponent />
    </LanguageProvider>
  ),
  errorComponent: (props) => (
    <LanguageProvider>
      <ErrorComponent {...props} />
    </LanguageProvider>
  ),
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <div className="flex min-h-screen flex-col bg-background">
          <Navbar />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
