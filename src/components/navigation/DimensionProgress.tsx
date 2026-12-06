import Link from "next/link";
import type { Locale, Dictionary, DimensionId } from "@/types/content";

const ids: DimensionId[] = ["0d", "1d", "2d", "3d", "4d"];
const active: Record<DimensionId, string> = {
  "0d": "bg-dim-0d border-dim-0d",
  "1d": "bg-dim-1d border-dim-1d",
  "2d": "bg-dim-2d border-dim-2d",
  "3d": "bg-dim-3d border-dim-3d",
  "4d": "bg-dim-4d border-dim-4d",
};

export function DimensionProgress({
  lang,
  current,
  dict,
}: {
  lang: Locale;
  current?: DimensionId;
  dict: Dictionary;
}) {
  return (
    <nav aria-label={dict.home.progressionLabel}>
      <ol className="flex items-center gap-2 sm:gap-3">
        {ids.map((id, i) => {
          const isCurrent = id === current;
          return (
            <li key={id} className="flex items-center gap-2 sm:gap-3">
              <Link
                href={`/${lang}/dimension/${id}`}
                className={`w-8 h-8 sm:w-9 sm:h-9 border text-xs flex items-center justify-center transition-colors ${
                  isCurrent ? `${active[id]} text-white` : "border-border text-muted-strong hover:text-foreground"
                }`}
                aria-current={isCurrent ? "page" : undefined}
                title={dict.dimensions[id].name}
              >
                {dict.dimensions[id].number}
              </Link>
              {i < ids.length - 1 && <span className="text-border" aria-hidden>—</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
