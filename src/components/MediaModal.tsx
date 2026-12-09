import { useRef } from "react";
import type { MouseEvent, TouchEvent } from "react";
import type { GalleryItem } from "../data/gallery";

interface MediaModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function MediaModal({ items, currentIndex, onClose, onNavigate }: MediaModalProps) {
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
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
    if (touchStartXRef.current === null || currentIndex === null) return;

    const deltaX = event.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = event.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    const nextIndex = currentIndex + (deltaX < 0 ? 1 : -1);
    if (nextIndex >= 0 && nextIndex < items.length) {
      onNavigate(nextIndex);
    }
  };

  const handleTouchCancel = () => {
    touchStartXRef.current = null;
  };

  if (!isOpen || !currentItem) {
    return null;
  }

  return (
    <div
      id="imageModal"
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
    >
      <span
        className="absolute top-4 right-6 text-white text-3xl cursor-pointer"
        onClick={onClose}
      >
        ×
      </span>
      {currentItem.type === "video" ? (
        <video
          key={currentItem.src}
          id="modalImage"
          src={currentItem.src}
          controls
          autoPlay
          playsInline
          className="max-w-full max-h-full rounded shadow-lg"
        />
      ) : (
        <img
          key={currentItem.src}
          id="modalImage"
          src={currentItem.src}
          alt={currentItem.alt ?? ""}
          className="max-w-full max-h-full rounded shadow-lg"
        />
      )}
    </div>
  );
}
