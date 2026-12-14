import { useMemo } from "react";
import { Play } from "lucide-react";
import type { GalleryItem } from "../data/gallery";

interface GalleryCarouselProps {
  items: GalleryItem[];
  onOpenModal: (index: number) => void;
}

interface IndexedGalleryItem {
  item: GalleryItem;
  originalIndex: number;
}

const MIN_ROW_ITEMS = 8;

function buildBalancedOppositeRows(
  items: GalleryItem[],
): [IndexedGalleryItem[], IndexedGalleryItem[]] {
  const images: IndexedGalleryItem[] = [];
  const videos: IndexedGalleryItem[] = [];

  items.forEach((item, originalIndex) => {
    if (item.type === "video") {
      videos.push({ item, originalIndex });
    } else {
      images.push({ item, originalIndex });
    }
  });

  // Interleave video items evenly among photos so both rows open with varied media
  const mixed: IndexedGalleryItem[] = [];
  const interval = videos.length > 0 ? Math.max(2, Math.floor(images.length / videos.length)) : 0;
  let videoCursor = 0;

  images.forEach((imgEntry, index) => {
    mixed.push(imgEntry);
    if (videoCursor < videos.length && interval > 0 && (index + 1) % interval === 0) {
      mixed.push(videos[videoCursor]);
      videoCursor += 1;
    }
  });

  while (videoCursor < videos.length) {
    mixed.push(videos[videoCursor]);
    videoCursor += 1;
  }

  const topRow: IndexedGalleryItem[] = [];
  const bottomRowRaw: IndexedGalleryItem[] = [];

  mixed.forEach((entry, index) => {
    if (index % 2 === 0) {
      topRow.push(entry);
    } else {
      bottomRowRaw.push(entry);
    }
  });

  const bottomRow = bottomRowRaw.length > 0 ? [...bottomRowRaw].reverse() : [...topRow];

  const ensureDenseRow = (row: IndexedGalleryItem[]): IndexedGalleryItem[] => {
    if (row.length === 0) return [];
    const filled = [...row];
    while (filled.length < MIN_ROW_ITEMS) {
      filled.push(...row);
    }
    return filled;
  };

  return [ensureDenseRow(topRow), ensureDenseRow(bottomRow)];
}

interface MarqueeRowProps {
  entries: IndexedGalleryItem[];
  direction: "left" | "right";
  onOpenModal: (index: number) => void;
}

function MarqueeRow({ entries, direction, onOpenModal }: MarqueeRowProps) {
  const trackDirectionClass =
    direction === "left" ? "marquee-track-left" : "marquee-track-right";

  const renderGroup = (isClone: boolean) => (
    <div
      aria-hidden={isClone || undefined}
      className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5"
    >
      {entries.map(({ item, originalIndex }, idx) => (
        <button
          key={`${isClone ? "clone" : "main"}-${item.src}-${idx}`}
          type="button"
          tabIndex={isClone ? -1 : 0}
          aria-label={isClone ? undefined : `Ampliar ${item.alt}`}
          onClick={() => onOpenModal(originalIndex)}
          className="marquee-card group relative shrink-0 w-[224px] sm:w-[272px] lg:w-[304px] aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-950 shadow-sm cursor-pointer transition-[transform,box-shadow,border-color] duration-300 ease-out hover:scale-[1.02] hover:shadow-md hover:border-orange-300/80 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
        >
          {item.type === "video" ? (
            <>
              <video
                src={item.src}
                preload="metadata"
                muted
                playsInline
                className="w-full h-full object-cover"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:bg-orange-500/90"
              >
                <Play className="h-3.5 w-3.5 fill-white ml-0.5" aria-hidden="true" />
              </span>
            </>
          ) : (
            <img
              src={item.src}
              alt={isClone ? "" : item.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div className="marquee-viewport relative w-full">
      <div className={`marquee-track ${trackDirectionClass}`}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export function GalleryCarousel({ items, onOpenModal }: GalleryCarouselProps) {
  const [topRow, bottomRow] = useMemo(() => buildBalancedOppositeRows(items), [items]);

  if (items.length === 0) return null;

  return (
    <div
      className="marquee-container relative w-full overflow-hidden py-2 select-none"
      role="region"
      aria-roledescription="galería continua"
      aria-label="Galería de proyectos de KB Seguridad Electrónica"
    >
      {/* Subtle lateral fade edges so cards blend gracefully inside container */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-white to-transparent"
      />

      <div className="flex flex-col gap-4 sm:gap-5">
        <MarqueeRow entries={topRow} direction="left" onOpenModal={onOpenModal} />
        <MarqueeRow entries={bottomRow} direction="right" onOpenModal={onOpenModal} />
      </div>
    </div>
  );
}
