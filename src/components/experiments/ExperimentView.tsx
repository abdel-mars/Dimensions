"use client";

import dynamic from "next/dynamic";
import type { Dictionary, DimensionId } from "@/types/content";

const placeholder = () => <div className="h-56 w-full border border-border bg-[#fcfcfa] sm:h-72" />;

const PointExperiment = dynamic(
  () => import("./PointExperiment").then((m) => m.PointExperiment),
  { ssr: false, loading: placeholder }
);
const LineExperiment = dynamic(
  () => import("./LineExperiment").then((m) => m.LineExperiment),
  { ssr: false, loading: placeholder }
);
const PlaneExperiment = dynamic(
  () => import("./PlaneExperiment").then((m) => m.PlaneExperiment),
  { ssr: false, loading: placeholder }
);
const CubeExperiment = dynamic(
  () => import("./CubeExperiment").then((m) => m.CubeExperiment),
  { ssr: false, loading: placeholder }
);
const TesseractExperiment = dynamic(
  () => import("./TesseractExperiment").then((m) => m.TesseractExperiment),
  { ssr: false, loading: placeholder }
);

export function ExperimentView({
  id,
  dict,
  variant,
}: {
  id: DimensionId;
  dict: Dictionary;
  variant: "see" | "explore";
}) {
  const ui = dict.ui;

  switch (id) {
    case "0d":
      return <PointExperiment labels={{ ...dict.experiments.point, ...ui }} variant={variant} />;
    case "1d":
      return <LineExperiment labels={{ ...dict.experiments.line, ...ui }} variant={variant} />;
    case "2d":
      return <PlaneExperiment labels={{ ...dict.experiments.plane, ...ui }} variant={variant} />;
    case "3d":
      return <CubeExperiment labels={{ ...dict.experiments.cube, ...ui }} variant={variant} />;
    case "4d":
      return <TesseractExperiment labels={{ ...dict.experiments.tesseract, ...ui }} variant={variant} />;
  }
}
