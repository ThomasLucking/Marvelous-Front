import { lazy, Suspense, useId, useRef } from "react";
import { SectionHeading } from "@/components/molecules";
import { ScanlineDraw } from "@/components/wrappers";
import { BLOCK_WALL_PRELOAD } from "@/constants/blockWall";
import { blockWallHeading, blockWallPicture } from "@/content/blockWall";
import { useInViewOnce } from "@/hooks/useInViewOnce";

// three.js is its own chunk: fetched only when the section nears the viewport.
const BlockWall3d = lazy(() =>
  import("@/components/atoms/BlockWall3d").then((m) => ({ default: m.BlockWall3d })),
);

/**
 * Block wall section (specs/3d/01, ADR 0004), between Articles and Clients:
 * SectionHeading, then a wide band holding the 3D wall, in its calm,
 * clickable mode (a clicked piece pops out and lights up).
 * Until three.js arrives the band is empty Paper; once it does, the wall
 * appears with a Scanline draw (the first time it is in view).
 */
export function BlockWall() {
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const near = useInViewOnce(ref, BLOCK_WALL_PRELOAD);
  const empty = <div className="art-frame block-wall__frame" />;

  return (
    <section id={blockWallHeading.id} aria-labelledby={titleId}>
      <div className="page-container page-grid">
        <SectionHeading id={titleId} title={blockWallHeading.title} />
        <div ref={ref} className="block-wall__band">
          {near ? (
            <Suspense fallback={empty}>
              <ScanlineDraw>
                <div className="art-frame block-wall__frame">
                  <BlockWall3d label={blockWallPicture.label} interactive />
                </div>
              </ScanlineDraw>
            </Suspense>
          ) : (
            empty
          )}
        </div>
      </div>
    </section>
  );
}
