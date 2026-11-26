import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Bell, X } from "lucide-react";
import { changelog, formatChangelogDate } from "../../Data/changelog";

const STORAGE_KEY = "portfolio-whats-new-seen";

const readSeenId = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const WhatsNew = () => {
  const [open, setOpen] = useState(false);
  const [seenId, setSeenId] = useState<string | null>(readSeenId);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const latest = changelog[0];
  const hasUnread = Boolean(latest && latest.id !== seenId);

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setOpen(false);
      buttonRef.current?.focus();
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;

      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [open]);

  const toggle = () => {
    const next = !open;
    setOpen(next);

    if (next && latest && latest.id !== seenId) {
      setSeenId(latest.id);
      try {
        window.localStorage.setItem(STORAGE_KEY, latest.id);
      } catch {
        // The dot may return next visit if storage is blocked.
      }
    }
  };

  return (
    <div className="whats-new">
      <button
        ref={buttonRef}
        type="button"
        className={`header-icon-button${hasUnread ? " has-unread" : ""}`}
        onClick={toggle}
        aria-label="What's new"
        aria-expanded={open}
        aria-controls="whats-new-panel"
        title="What's new"
      >
        <Bell size={20} strokeWidth={1.5} aria-hidden="true" />
        {hasUnread && <span className="unread-dot" aria-hidden="true" />}
      </button>

      {open && (
        <div
          className="whats-new-panel"
          id="whats-new-panel"
          role="dialog"
          aria-label="What's new"
          ref={panelRef}
        >
          <header className="whats-new-head">
            <div>
              <span className="whats-new-eyebrow">~/changelog</span>
              <h2>What&apos;s new</h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="header-icon-button whats-new-close"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              aria-label="Close what's new"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <ol className="whats-new-list">
            {changelog.map((entry, index) => (
              <li key={entry.id}>
                <Link to={entry.href} onClick={() => setOpen(false)}>
                  <span className="whats-new-date">
                    {formatChangelogDate(entry.date)}
                    {index === 0 && (
                      <em className="whats-new-latest">Latest</em>
                    )}
                  </span>
                  <strong>{entry.title}</strong>
                  <span className="whats-new-detail">{entry.detail}</span>
                  <ArrowUpRight
                    className="whats-new-arrow"
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default WhatsNew;
