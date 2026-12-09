import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import type { GalleryItem } from "../data/gallery";

interface GalleryCarouselProps {
  items: GalleryItem[];
  onOpenModal: (index: number) => void;
}

export function GalleryCarousel({ items, onOpenModal }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);
  const suppressClickUntilRef = useRef<number>(0);

  const updateCarousel = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel || carousel.children.length === 0) return;

    const firstSlide = carousel.children[0] as HTMLElement;
    const slideWidth = firstSlide.offsetWidth + 16;
    carousel.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }, [currentIndex]);

  useEffect(() => {
    updateCarousel();
  }, [updateCarousel]);

  useEffect(() => {
    window.addEventListener("resize", updateCarousel);
    return () => window.removeEventListener("resize", updateCarousel);
  }, [updateCarousel]);

  const nextSlide = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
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
        {items.map((item, index) =>
          item.type === "video" ? (
            <video
              key={item.src}
              src={item.src}
              className="w-full h-40 object-cover rounded cursor-pointer"
              onClick={() => handleItemClick(index)}
              muted
              playsInline
            />
          ) : (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt ?? "imagen 4"}
              className="w-full h-40 object-cover rounded cursor-pointer"
              onClick={() => handleItemClick(index)}
            />
          ),
        )}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black rounded-full shadow w-8 h-8 text-white"
      >
        ←
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black rounded-full shadow w-8 h-8 text-white"
      >
        →
      </button>
    </div>
  );
}
