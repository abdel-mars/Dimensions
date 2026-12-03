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
  const ui = dict.ui;

  const views = (() => {
    switch (id) {
      case "0d": {
        const labels = { ...dict.experiments.point, ...ui };
        return {
          see: <PointExperiment labels={labels} variant="see" />,
          explore: <PointExperiment labels={labels} variant="explore" />,
        };
      }
      case "1d": {
        const labels = { ...dict.experiments.line, ...ui };
        return {
          see: <LineExperiment labels={labels} variant="see" />,
          explore: <LineExperiment labels={labels} variant="explore" />,
        };
      }
      case "2d": {
        const labels = { ...dict.experiments.plane, ...ui };
        return {
          see: <PlaneExperiment labels={labels} variant="see" />,
          explore: <PlaneExperiment labels={labels} variant="explore" />,
        };
      }
      case "3d": {
        const labels = { ...dict.experiments.cube, ...ui };
        return {
          see: <CubeExperiment labels={labels} variant="see" />,
          explore: <CubeExperiment labels={labels} variant="explore" />,
        };
      }
      case "4d": {
        const labels = { ...dict.experiments.tesseract, ...ui };
        return {
          see: <TesseractExperiment labels={labels} variant="see" />,
          explore: <TesseractExperiment labels={labels} variant="explore" />,
        };
      }
    }
  })();

  return (
    <LessonShell
      lang={lang}
      dict={dict}
      lesson={lesson}
      nextId={nextId[id]}
      seeVisual={views.see}
      experiment={views.explore}
    />
  );
}
