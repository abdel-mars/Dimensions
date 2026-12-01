export type Locale = "en" | "fr" | "ar";

export type DimensionId = "0d" | "1d" | "2d" | "3d" | "4d";

export interface DimensionLesson {
  id: DimensionId;
  number: string;
  name: string;
  shortDescription: string;
  discoverQuestion: string;
  seeCaption: string;
  exploreInstructions: string;
  understandBeginner: string;
  understandIntermediate: string;
  understandAdvanced: string;
  memorySentence: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    language: string;
    startJourney: string;
    continue: string;
    nextDimension: string;
    backHome: string;
    explore: string;
  };
  home: {
    title: string;
    subtitle: string;
    progressionLabel: string;
  };
  lesson: {
    discover: string;
    see: string;
    explore: string;
    understand: string;
    continue: string;
    beginner: string;
    intermediate: string;
    advanced: string;
    reset: string;
  };
  experiments: {
    point: { label: string; size: string };
    line: { position: string };
    plane: { planeLabel: string; crossSection: string; sphereHeight: string; noIntersection: string; circleRadius: string };
    cube: { hint: string };
    tesseract: { xw: string; yw: string; zw: string; distance: string; animate: string; verticesEdges: string };
  };
  dimensions: Record<DimensionId, DimensionLesson>;
}
