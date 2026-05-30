"use client";

import "./V3HeroPosterWall.css";

const POSTERS = [
  "6-days",
  "al-sada-al-afadel",
  "assassins",
  "batal-al-alam",
  "deebo",
  "farqet-el-saher",
  "fasel-men",
  "restart",
  "rosesandchocolate",
  "sheqo",
  "sikosiko",
  "the-silk-kingdom",
  "watar-hasas",
] as const;

// Each row gets the full catalog shifted by a different offset so
// vertically-adjacent posters don't line up. Posters repeat — that's fine,
// it's a marquee, not a unique grid.
function shifted(offset: number): string[] {
  return [...POSTERS.slice(offset), ...POSTERS.slice(0, offset)];
}

const ROWS = [
  { posters: shifted(0),  duration: "140s", direction: "left"  as const },
  { posters: shifted(3),  duration: "180s", direction: "right" as const },
  { posters: shifted(6),  duration: "160s", direction: "left"  as const },
  { posters: shifted(9),  duration: "200s", direction: "right" as const },
  { posters: shifted(12), duration: "150s", direction: "left"  as const },
];

export function V3HeroPosterWall() {
  return (
    <div aria-hidden className="v3-poster-wall">
      {ROWS.map((row, ri) => (
        <div
          key={`row-${ri}`}
          className="v3-poster-row"
          data-dir={row.direction}
          style={{ animationDuration: row.duration }}
        >
          {[...row.posters, ...row.posters].map((slug, i) => (
            <span
              key={`r${ri}-${i}-${slug}`}
              className="v3-poster-tile"
              style={{ backgroundImage: `url(/v3/posters/${slug}.webp)` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
