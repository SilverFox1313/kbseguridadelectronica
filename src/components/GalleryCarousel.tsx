import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import type { GalleryItem } from "../data/gallery";

interface GalleryCarouselProps {
  items: GalleryItem[];
  onOpenModal: (index: number) => void;
}

const SLIDE_GAP_PX = 16;

export function GalleryCarousel({ items, onOpenModal }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(Math.max(0, items.length - 1));
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);
  const suppressClickUntilRef = useRef<number>(0);

  const computeBoundsAndTransform = useCallback(() => {
    const carousel = carouselRef.current;
    const viewport = carousel?.parentElement;
    if (!carousel || !viewport || carousel.children.length === 0) return;

    const firstSlide = carousel.children[0] as HTMLElement;
    const slideStep = firstSlide.offsetWidth + SLIDE_GAP_PX;
    if (slideStep <= SLIDE_GAP_PX) return;

    const visibleSlides = Math.max(
      1,
      Math.floor((viewport.clientWidth + SLIDE_GAP_PX) / slideStep),
    );
    const nextMaxIndex = Math.max(0, items.length - visibleSlides);
    setMaxIndex(nextMaxIndex);

    const clampedIndex = Math.min(currentIndex, nextMaxIndex);
    if (clampedIndex !== currentIndex) {
      setCurrentIndex(clampedIndex);
    }

    const maxTranslate = Math.max(0, carousel.scrollWidth - viewport.clientWidth);
    const targetTranslate = Math.min(clampedIndex * slideStep, maxTranslate);
    carousel.style.transform = `translateX(-${targetTranslate}px)`;
  }, [currentIndex, items.length]);

  useEffect(() => {
    computeBoundsAndTransform();
  }, [computeBoundsAndTransform]);

  useEffect(() => {
    window.addEventListener("resize", computeBoundsAndTransform);
    return () => window.removeEventListener("resize", computeBoundsAndTransform);
  }, [computeBoundsAndTransform]);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) {
      touchStartXRef.current = null;
      return;
    }

    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = event.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    suppressClickUntilRef.current = Date.now() + 500;
    if (deltaX > 0) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  const handleTouchCancel = () => {
    touchStartXRef.current = null;
  };

  const handleItemClick = (index: number) => {
    if (Date.now() < suppressClickUntilRef.current) {
      suppressClickUntilRef.current = 0;
      return;
    }

    onOpenModal(index);
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div
        id="carousel"
        ref={carouselRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        className="flex gap-4 transition-transform duration-500 ease-in-out"
      >
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => handleItemClick(index)}
            aria-label={`Ampliar ${item.alt}`}
            className="shrink-0 w-full sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] h-40 rounded overflow-hidden cursor-pointer p-0 border-0 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {item.type === "video" ? (
              <video
                src={item.src}
                preload="metadata"
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            )}
          </button>
        ))}
      </div>

      <button
        type="button"
        aria-label="Anterior"
        onClick={prevSlide}
        disabled={currentIndex === 0}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black rounded-full shadow w-8 h-8 text-white disabled:opacity-40"
      >
        ←
      </button>
      <button
        type="button"
        aria-label="Siguiente"
        onClick={nextSlide}
        disabled={currentIndex >= maxIndex}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black rounded-full shadow w-8 h-8 text-white disabled:opacity-40"
      >
        →
      </button>
    </div>
  );
}
