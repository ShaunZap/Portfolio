import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "../../styles/ProjectLightbox.css";

type ProjectLightboxProps = {
  images: string[];
  title: string;
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const padTwo = (value: number) => String(value).padStart(2, "0");

const ProjectLightbox = ({
  images,
  title,
  index,
  onIndexChange,
  onClose,
}: ProjectLightboxProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const total = images.length;
  const current = total > 0 ? ((index % total) + total) % total : 0;

  const step = useCallback(
    (direction: 1 | -1) => {
      if (total < 2) return;
      onIndexChange((current + direction + total) % total);
    },
    [current, onIndexChange, total]
  );

  // Lock the page scroll behind the modal and restore focus when it closes.
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const main = document.querySelector<HTMLElement>(".main-content");
    const previousOverflow = main?.style.overflow ?? "";

    if (main) main.style.overflow = "hidden";
    window.dispatchEvent(new Event("portfolio:modal-open"));
    closeButtonRef.current?.focus();

    return () => {
      if (main) main.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  // Keyboard navigation, escape to close, and a basic focus trap.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, step]);

  // Warm the neighbouring images so previous/next feels instant.
  useEffect(() => {
    if (total < 2) return;

    const neighbours = [
      images[(current + 1) % total],
      images[(current - 1 + total) % total],
    ];

    neighbours.forEach((src) => {
      const image = new Image();
      image.src = src;
    });
  }, [current, images, total]);

  if (total === 0) return null;

  const currentImage = images[current];

  return createPortal(
    <div
      className="project-lightbox"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="project-lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} image gallery`}
      >
        <header className="project-lightbox-head">
          <div className="project-lightbox-title">
            <span className="project-lightbox-eyebrow">~/gallery</span>
            <h2>{title}</h2>
          </div>
          <span className="project-lightbox-count" aria-live="polite">
            {padTwo(current + 1)} / {padTwo(total)}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="project-lightbox-close"
            onClick={onClose}
            aria-label="Close gallery"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <figure className="project-lightbox-stage">
          <img
            src={currentImage}
            alt={`${title} case study image ${current + 1} of ${total}`}
            decoding="async"
          />
          {total > 1 && (
            <>
              <button
                type="button"
                className="project-lightbox-nav is-prev"
                onClick={() => step(-1)}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="project-lightbox-nav is-next"
                onClick={() => step(1)}
                aria-label="Next image"
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </>
          )}
        </figure>

        <footer className="project-lightbox-foot">
          <span>
            Image {current + 1} of {total}
          </span>
          <span className="project-lightbox-hint" aria-hidden="true">
            ← → browse · Esc close
          </span>
        </footer>
      </div>
    </div>,
    document.body
  );
};

export default ProjectLightbox;
