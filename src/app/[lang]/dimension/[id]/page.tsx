import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { LessonShell } from "@/components/lesson/LessonShell";
import { ExperimentView } from "@/components/experiments/ExperimentView";
import type { DimensionId } from "@/types/content";

const ids: DimensionId[] = ["0d", "1d", "2d", "3d", "4d"];
const nextId: Record<DimensionId, DimensionId | null> = {
  "0d": "1d",
  "1d": "2d",
  "2d": "3d",
  "3d": "4d",
  "4d": null,
};

export function generateStaticParams() {
  return ["en", "fr", "ar"].flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export default function DimensionPage({
  params,
  searchParams,
}: {
  params: { lang: string; id: string };
  searchParams?: { journey?: string | string[] };
}) {
  if (!isLocale(params.lang) || !ids.includes(params.id as DimensionId)) notFound();
  const lang = params.lang;
  const id = params.id as DimensionId;
  const dict = getDictionary(lang);
  const journey = searchParams?.journey === "1";

  return (
    <LessonShell
      lang={lang}
      dict={dict}
      lesson={dict.dimensions[id]}
      nextId={nextId[id]}
      journey={journey}
      step={ids.indexOf(id) + 1}
      seeVisual={<ExperimentView id={id} dict={dict} variant="see" />}
      experiment={<ExperimentView id={id} dict={dict} variant="explore" />}
    />
  );
}
