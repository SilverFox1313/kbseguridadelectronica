import { useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import { Play } from "lucide-react";
import type { GalleryItem } from "../data/gallery";

interface GalleryCarouselProps {
  items: GalleryItem[];
  onOpenModal: (index: number) => void;
}

const COVERFLOW_OFFSETS = [-3, -2, -1, 0, 1, 2, 3] as const;
const MAX_DOTS = 5;

function getWrappedIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

function getCoverflowClasses(offset: number): string {
  switch (offset) {
    case 0:
      return "z-30 translate-x-0 scale-100 opacity-100 shadow-sm border-gray-900";
    case -1:
      return "z-20 -translate-x-[18%] md:-translate-x-[40%] lg:-translate-x-[45%] scale-[0.86] md:scale-[0.84] opacity-85 md:opacity-90 border-gray-800";
    case 1:
      return "z-20 translate-x-[18%] md:translate-x-[40%] lg:translate-x-[45%] scale-[0.86] md:scale-[0.84] opacity-85 md:opacity-90 border-gray-800";
    case -2:
      return "z-10 -translate-x-[26%] md:-translate-x-[56%] lg:-translate-x-[68%] scale-[0.74] md:scale-[0.68] opacity-0 md:opacity-65 border-gray-700 pointer-events-none md:pointer-events-auto";
    case 2:
      return "z-10 translate-x-[26%] md:translate-x-[56%] lg:translate-x-[68%] scale-[0.74] md:scale-[0.68] opacity-0 md:opacity-65 border-gray-700 pointer-events-none md:pointer-events-auto";
    case -3:
      return "z-0 -translate-x-[32%] md:-translate-x-[72%] lg:-translate-x-[84%] scale-[0.6] opacity-0 pointer-events-none border-gray-700";
    default:
      return "z-0 translate-x-[32%] md:translate-x-[72%] lg:translate-x-[84%] scale-[0.6] opacity-0 pointer-events-none border-gray-700";
  }
}

function getScrimOpacityClass(offset: number): string {
  const dist = Math.abs(offset);
  if (dist === 0) return "opacity-0";
  if (dist === 1) return "opacity-20";
  return "opacity-40";
}

export function GalleryCarousel({ items, onOpenModal }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);
  const gestureAxisRef = useRef<"x" | "y" | null>(null);
  const suppressClickUntilRef = useRef<number>(0);

  const total = items.length;
  if (total === 0) return null;

  const nextSlide = () => {
    setCurrentIndex((prev) => getWrappedIndex(prev + 1, total));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => getWrappedIndex(prev - 1, total));
  };

  const resetTouchState = () => {
    touchStartXRef.current = null;
    gestureAxisRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      resetTouchState();
      return;
    }

    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
    gestureAxisRef.current = null;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || event.touches.length !== 1) return;

    const deltaX = event.touches[0].clientX - touchStartXRef.current;
    const deltaY = event.touches[0].clientY - touchStartYRef.current;

    if (gestureAxisRef.current === null) {
      if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) return;
      gestureAxisRef.current = Math.abs(deltaX) > Math.abs(deltaY) ? "x" : "y";
    }

    if (gestureAxisRef.current === "x") {
      setIsDragging(true);
      const clampedOffset = Math.max(-130, Math.min(130, deltaX * 0.85));
      setDragOffsetPx(clampedOffset);
    }
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = event.changedTouches[0].clientY - touchStartYRef.current;
    const wasHorizontal = gestureAxisRef.current === "x" || Math.abs(deltaX) > Math.abs(deltaY);

    resetTouchState();

    if (!wasHorizontal || Math.abs(deltaX) < 45) return;

    suppressClickUntilRef.current = Date.now() + 500;
    if (deltaX > 0) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  const handleTouchCancel = () => {
    resetTouchState();
  };

  const handleCardClick = (itemIndex: number, offset: number) => {
    if (Date.now() < suppressClickUntilRef.current) {
      suppressClickUntilRef.current = 0;
      return;
    }

    if (offset === 0) {
      onOpenModal(itemIndex);
    } else {
      setCurrentIndex(itemIndex);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      prevSlide();
    } else if (event.key === "ArrowRight") {
      nextSlide();
    }
  };

  const visibleDotCount = Math.min(MAX_DOTS, total);
  const halfWindow = Math.floor(visibleDotCount / 2);
  let dotStart = currentIndex - halfWindow;
  if (dotStart < 0) dotStart = 0;
  if (dotStart + visibleDotCount > total) dotStart = total - visibleDotCount;
  const visibleDots = Array.from({ length: visibleDotCount }, (_, i) => dotStart + i);

  return (
    <div
      className="w-full overflow-x-hidden pt-0 pb-2 sm:py-3"
      onKeyDown={handleKeyDown}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Galería de proyectos de KB Seguridad Electrónica"
    >
      <div
        id="carousel"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        className="relative mx-auto w-full px-0 sm:px-6 pt-1 pb-3 sm:py-3 touch-pan-y select-none"
      >
        <div className="relative mx-auto w-[74%] sm:w-[70%] md:w-[54%] lg:w-[48%] max-w-[540px] aspect-[4/3] sm:aspect-[16/10]">
          <div
            className={`relative w-full h-full ${isDragging ? "" : "carousel-card-motion"}`}
            style={{ transform: `translate3d(${dragOffsetPx}px, 0, 0)` }}
          >
            {COVERFLOW_OFFSETS.map((offset) => {
              const itemIndex = getWrappedIndex(currentIndex + offset, total);
              const item = items[itemIndex];
              const isCenter = offset === 0;

              return (
                <button
                  key={item.src}
                  type="button"
                  tabIndex={isCenter ? 0 : -1}
                  aria-hidden={Math.abs(offset) > 2 ? true : undefined}
                  aria-label={isCenter ? `Ampliar ${item.alt}` : `Centrar ${item.alt}`}
                  onClick={() => handleCardClick(itemIndex, offset)}
                  className={`carousel-card-motion group absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-2 bg-gray-950 p-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${getCoverflowClasses(
                    offset,
                  )}`}
                >
                  <span className="block w-full h-full transition-transform duration-150 group-active:scale-[0.97]">
                    {item.type === "video" ? (
                      <>
                        <video
                          src={item.src}
                          preload="metadata"
                          muted
                          playsInline
                          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
                            isCenter ? "group-hover:scale-[1.03]" : ""
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 right-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-orange-500/90 group-active:scale-95"
                        >
                          <Play className="h-3.5 w-3.5 fill-white ml-0.5" aria-hidden="true" />
                        </span>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
                          isCenter ? "group-hover:scale-[1.03]" : ""
                        }`}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-slate-950 transition-opacity duration-300 ${getScrimOpacityClass(
                        offset,
                      )}`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 shadow-md border border-black/10"
            aria-label="Indicadores de diapositiva"
          >
            {visibleDots.map((dotIndex) => {
              const isActive = dotIndex === currentIndex;
              return (
                <button
                  key={dotIndex}
                  type="button"
                  aria-label={`Ir a la diapositiva ${dotIndex + 1} de ${total}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setCurrentIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition-all duration-300 ease-out active:scale-90 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    isActive
                      ? "w-6 bg-orange-500 opacity-100"
                      : "w-2.5 bg-gray-300 opacity-85 hover:opacity-100 hover:bg-gray-500 hover:scale-110"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
