import Link from "next/link";
import type { Locale, Dictionary } from "@/types/content";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-4 sm:py-5 flex items-center justify-between gap-4">
        <Link href={`/${lang}`} className="text-sm tracking-[0.2em] uppercase font-medium text-foreground">
          {dict.meta.title}
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav aria-label={dict.nav.home} className="hidden sm:block">
            <Link href={`/${lang}`} className="text-sm text-muted-strong hover:text-foreground transition-colors">
              {dict.nav.home}
            </Link>
          </nav>
          <LanguageSwitcher lang={lang} label={dict.nav.language} />
        </div>
      </div>
    </header>
  );
}
