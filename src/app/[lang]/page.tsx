import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import type { DimensionId } from "@/types/content";

const dimensionIds: DimensionId[] = ["0d", "1d", "2d", "3d", "4d"];
const accentClass: Record<DimensionId, string> = {
  "0d": "text-dim-0d",
  "1d": "text-dim-1d",
  "2d": "text-dim-2d",
  "3d": "text-dim-3d",
  "4d": "text-dim-4d",
};

function DimensionGlyph({ id }: { id: DimensionId }) {
  const c = "currentColor";
  return (
    <svg viewBox="0 0 80 80" className="w-14 h-14 sm:w-16 sm:h-16" fill="none" stroke={c} strokeWidth="2" aria-hidden>
      {id === "0d" && <circle cx="40" cy="40" r="3.5" fill={c} stroke="none" />}
      {id === "1d" && <line x1="16" y1="40" x2="64" y2="40" />}
      {id === "2d" && <rect x="20" y="20" width="40" height="40" />}
      {id === "3d" && (
        <g>
          <rect x="18" y="26" width="34" height="34" />
          <path d="M28 16h34v34M18 26l10-10M52 26l10-10M52 60l10-10" />
        </g>
      )}
      {id === "4d" && (
        <g opacity="0.95">
          <rect x="14" y="30" width="28" height="28" />
          <rect x="38" y="22" width="28" height="28" />
          <path d="M14 30l24-8M42 30l24-8M42 58l24-8M14 58l24-8" />
        </g>
      )}
    </svg>
  );
}

export default function HomePage({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  const dict = getDictionary(params.lang);
  const lang = params.lang;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <section className="max-w-6xl w-full mx-auto px-6 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-balance mb-4">
          {dict.home.title}
        </h1>
        <p className="text-lg sm:text-xl text-muted">{dict.home.subtitle}</p>
      </section>

      <section aria-label={dict.home.progressionLabel} className="flex-1 max-w-6xl w-full mx-auto px-6 pb-10">
        <div className="grid gap-0 sm:grid-cols-5 border-t border-border">
          {dimensionIds.map((id, i) => {
            const d = dict.dimensions[id];
            return (
              <div key={id} className="relative">
                <Link
                  href={`/${lang}/dimension/${id}`}
                  className="group block py-5 sm:py-6 sm:px-4 border-b sm:border-b-0 sm:border-e border-border h-full hover:bg-black/[0.015] transition-colors"
                >
                  <div className={`${accentClass[id]} mb-4`}>
                    <DimensionGlyph id={id} />
                  </div>
                  <div className="text-xs tracking-[0.18em] text-muted-strong mb-2">{d.number}</div>
                  <h2 className="text-xl font-medium mb-2">{d.name}</h2>
                  <p className="text-sm text-muted-strong leading-relaxed mb-4">{d.shortDescription}</p>
                  <span className="text-sm text-foreground underline underline-offset-4 decoration-border group-hover:decoration-foreground transition-colors">
                    {dict.nav.explore}
                  </span>
                </Link>
                {i < dimensionIds.length - 1 && (
                  <div className="hidden sm:block absolute top-10 -end-3 text-muted text-lg" aria-hidden>
                    →
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl w-full mx-auto px-6 pb-10 sm:pb-14">
        <Link
          href={`/${lang}/journey`}
          className="inline-flex items-center gap-3 border border-foreground px-6 py-3 text-sm tracking-wide hover:bg-foreground hover:text-background transition-colors"
        >
          {dict.nav.startJourney}
          <span aria-hidden>→</span>
        </Link>
      </section>
    </div>
  );
}
