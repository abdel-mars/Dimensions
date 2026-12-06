"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { locales, localeNames } from "@/lib/i18n/config";
import type { Locale } from "@/types/content";

const STORAGE_KEY = "dimension-explorer-lang";

function withQuery(path: string) {
  const query = typeof window === "undefined" ? "" : window.location.search;
  return `${path}${query}`;
}

export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && saved !== lang) {
        const segments = pathname.split("/");
        if (segments.length > 1) {
          segments[1] = saved;
          router.replace(withQuery(segments.join("/")));
        }
      }
    } catch {}
  }, [lang, pathname, router]);

  function switchTo(next: Locale) {
    if (next === lang) return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `${STORAGE_KEY}=${next};path=/;max-age=31536000;samesite=lax`;
    } catch {}
    const segments = pathname.split("/");
    if (segments.length > 1) segments[1] = next;
    router.push(withQuery(segments.join("/") || `/${next}`));
  }

  return (
    <div className="flex items-center gap-1" aria-label={label}>
      {locales.map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          className={`px-2 py-1 text-xs tracking-wide transition-colors ${
            l === lang ? "text-foreground" : "text-muted-strong hover:text-foreground"
          }`}
          aria-current={l === lang ? "true" : undefined}
        >
          {localeNames[l]}
        </button>
      ))}
    </div>
  );
}
