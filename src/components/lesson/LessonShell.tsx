import Link from "next/link";
import type { Locale, Dictionary, DimensionLesson, DimensionId } from "@/types/content";
import { DimensionProgress } from "@/components/navigation/DimensionProgress";

const accent: Record<DimensionId, string> = {
  "0d": "var(--dim-0d)",
  "1d": "var(--dim-1d)",
  "2d": "var(--dim-2d)",
  "3d": "var(--dim-3d)",
  "4d": "var(--dim-4d)",
};

export function LessonShell({
  lang,
  dict,
  lesson,
  nextId,
  journey = false,
  step = 1,
  seeVisual,
  experiment,
}: {
  lang: Locale;
  dict: Dictionary;
  lesson: DimensionLesson;
  nextId: DimensionId | null;
  journey?: boolean;
  step?: number;
  seeVisual: React.ReactNode;
  experiment: React.ReactNode;
}) {
  const journeyQuery = journey ? "?journey=1" : "";
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:py-16">
      <div className="mb-10">
        <DimensionProgress lang={lang} current={lesson.id} dict={dict} />
        {journey && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-strong">
            <span>{dict.journey.label} · {dict.journey.step.replace("{n}", String(step))}</span>
            <Link
              href={`/${lang}`}
              className="underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
            >
              {dict.journey.exit}
            </Link>
          </div>
        )}
      </div>

      <header className="max-w-3xl mb-14">
        <div className="text-xs tracking-[0.2em] mb-3" style={{ color: accent[lesson.id] }}>
          {lesson.number} · {dict.lesson.discover}
        </div>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-tight mb-5">{lesson.name}</h1>
        <p className="text-lg text-muted">{lesson.discoverQuestion}</p>
      </header>

      <div className="grid gap-14">
        <section aria-labelledby="see-heading">
          <h2 id="see-heading" className="text-xs tracking-[0.18em] uppercase text-muted-strong mb-4">{dict.lesson.see}</h2>
          <p className="text-sm text-muted-strong max-w-2xl mb-6">{lesson.seeCaption}</p>
          <div className="border border-border bg-white/40">{seeVisual}</div>
        </section>

        <section aria-labelledby="explore-heading">
          <h2 id="explore-heading" className="text-xs tracking-[0.18em] uppercase text-muted-strong mb-4">{dict.lesson.explore}</h2>
          <p className="text-sm text-muted-strong max-w-2xl mb-6">{lesson.exploreInstructions}</p>
          <div className="border border-border bg-white/40">{experiment}</div>
        </section>

        <section aria-labelledby="understand-heading" className="max-w-3xl">
          <h2 id="understand-heading" className="text-xs tracking-[0.18em] uppercase text-muted-strong mb-4">{dict.lesson.understand}</h2>
          <p className="text-lg leading-relaxed mb-6">{lesson.understandBeginner}</p>
          <details className="border-t border-border py-4">
            <summary className="cursor-pointer text-sm text-muted-strong hover:text-foreground">
              {dict.lesson.intermediate} / {dict.lesson.advanced}
            </summary>
            <div className="mt-4 space-y-4 text-sm text-muted-strong leading-relaxed">
              <p><span className="text-foreground">{dict.lesson.intermediate}:</span> {lesson.understandIntermediate}</p>
              <p><span className="text-foreground">{dict.lesson.advanced}:</span> {lesson.understandAdvanced}</p>
            </div>
          </details>
          <p className="mt-8 text-base font-medium" style={{ color: accent[lesson.id] }}>
            {lesson.memorySentence}
          </p>
        </section>

        <section aria-labelledby="continue-heading" className="pt-4 border-t border-border flex flex-wrap gap-4">
          <h2 id="continue-heading" className="sr-only">{dict.lesson.continue}</h2>
          <Link href={`/${lang}`} className="px-5 py-3 text-sm border border-border text-muted-strong hover:text-foreground transition-colors">
            {journey ? dict.journey.exit : dict.nav.backHome}
          </Link>
          {nextId ? (
            <Link
              href={`/${lang}/dimension/${nextId}${journeyQuery}`}
              className="px-5 py-3 text-sm border border-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              {dict.nav.nextDimension}
            </Link>
          ) : (
            <Link
              href={`/${lang}`}
              className="px-5 py-3 text-sm border border-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              {journey ? dict.journey.complete : dict.nav.startJourney}
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
