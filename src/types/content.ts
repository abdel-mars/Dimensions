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
  journey: {
    label: string;
    step: string;
    exit: string;
    complete: string;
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
  ui: {
    play: string;
    pause: string;
    reset: string;
    speed: string;
    scrub: string;
    axes: string;
  };
  experiments: {
    point: { label: string; size: string; hint: string };
    line: { position: string; coordinate: string; width: string; hint: string };
    plane: {
      planeLabel: string;
      crossSection: string;
      sphereHeight: string;
      noIntersection: string;
      circleRadius: string;
      hint: string;
      flatView: string;
      radius: string;
    };
    cube: {
      hint: string;
      build: string;
      showFaces: string;
      vertices: string;
      edges: string;
      faces: string;
    };
    tesseract: {
      projection: string;
      perspective: string;
      orthographic: string;
      ignoreW: string;
      rotation: string;
      none: string;
      xw: string;
      yw: string;
      zw: string;
      xwzw: string;
      construction: string;
      cube: string;
      copy: string;
      connect: string;
      distance: string;
      animate: string;
      verticesEdges: string;
      trackedW: string;
      legend: string;
      axes: string;
      hint: string;
    };
  };
  dimensions: Record<DimensionId, DimensionLesson>;
}
