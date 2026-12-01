import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, getDirection } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import type { Locale } from "@/types/content";
import { SiteHeader } from "@/components/layout/SiteHeader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export async function generateStaticParams() {
  return [
    { lang: "en" },
    { lang: "fr" },
    { lang: "ar" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const lang = isLocale(params.lang) ? params.lang : "en";
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang as Locale;
  const dict = getDictionary(lang);
  const dir = getDirection(lang);

  return (
    <html lang={lang} dir={dir}>
      <body className={`${inter.variable} ${notoArabic.variable} font-sans bg-background text-foreground antialiased`}>
        <div className="min-h-screen flex flex-col">
          <SiteHeader lang={lang} dict={dict} />
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
