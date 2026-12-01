import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { LessonShell } from "@/components/lesson/LessonShell";
import { PointExperiment } from "@/components/experiments/PointExperiment";
import { LineExperiment } from "@/components/experiments/LineExperiment";
import { PlaneExperiment } from "@/components/experiments/PlaneExperiment";
import { CubeExperiment } from "@/components/experiments/CubeExperiment";
import { TesseractExperiment } from "@/components/experiments/TesseractExperiment";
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

export default function DimensionPage({ params }: { params: { lang: string; id: string } }) {
  if (!isLocale(params.lang) || !ids.includes(params.id as DimensionId)) notFound();
  const lang = params.lang;
  const id = params.id as DimensionId;
  const dict = getDictionary(lang);
  const lesson = dict.dimensions[id];
  const next = nextId[id];

  const experiment = (() => {
    switch (id) {
      case "0d":
        return <PointExperiment label={dict.experiments.point.label} sizeLabel={dict.experiments.point.size} />;
      case "1d":
        return <LineExperiment positionLabel={dict.experiments.line.position} />;
      case "2d":
        return <PlaneExperiment labels={dict.experiments.plane} />;
      case "3d":
        return <CubeExperiment hint={dict.experiments.cube.hint} />;
      case "4d":
        return <TesseractExperiment labels={dict.experiments.tesseract} />;
      default:
        return null;
    }
  })();

  return (
    <LessonShell
      lang={lang}
      dict={dict}
      lesson={lesson}
      nextId={next}
      experiment={experiment}
    />
  );
}
