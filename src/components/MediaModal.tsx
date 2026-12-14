import { useCallback, useEffect, useRef } from "react";
import type { MouseEvent, TouchEvent } from "react";
import { X } from "lucide-react";
import type { GalleryItem } from "../data/gallery";

interface MediaModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function MediaModal({ items, currentIndex, onClose, onNavigate }: MediaModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number>(0);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const currentItem = isOpen ? items[currentIndex] : null;

  const stopActiveVideo = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }, []);

  const handleClose = useCallback(() => {
    stopActiveVideo();
    onClose();
  }, [onClose, stopActiveVideo]);

  useEffect(() => {
    return () => {
      stopActiveVideo();
    };
  }, [currentItem?.src, stopActiveVideo]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      } else if (event.key === "ArrowLeft" && currentIndex > 0) {
        stopActiveVideo();
        onNavigate(currentIndex - 1);
      } else if (event.key === "ArrowRight" && currentIndex < items.length - 1) {
        stopActiveVideo();
        onNavigate(currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, handleClose, isOpen, items.length, onNavigate, stopActiveVideo]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      handleClose();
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
      stopActiveVideo();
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
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.alt}
      onClick={handleBackdropClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
    >
      <button
        type="button"
        aria-label="Cerrar"
        onClick={handleClose}
        className="absolute top-4 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white cursor-pointer border-0 transition-all duration-200 hover:bg-orange-500 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-400"
      >
        <X className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
      </button>
      {currentItem.type === "video" ? (
        <video
          key={currentItem.src}
          ref={videoRef}
          id="modalImage"
          src={currentItem.src}
          controls
          autoPlay
          playsInline
          className="modal-reveal max-w-full max-h-full rounded shadow-lg"
        />
      ) : (
        <img
          key={currentItem.src}
          id="modalImage"
          src={currentItem.src}
          alt={currentItem.alt}
          className="modal-reveal max-w-full max-h-full rounded shadow-lg"
        />
      )}
    </div>
  );
}
