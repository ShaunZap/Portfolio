import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Check,
  ChevronUp,
  Copy,
  Download,
  FileUser,
  Github,
  House,
  Link2,
  Linkedin,
  Mail,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import VisitorCount from "./sub-components/VisitorCount";
import "../styles/Footer.css";

const EMAIL = "shaunjesusbarreto@gmail.com";

const footerNav = [
  { to: "/", label: "Home", icon: House, end: true, featured: true },
] as const;

const FooterNavItem = ({
  to,
  label,
  icon: Icon,
  end,
  featured = false,
}: {
  to: string;
  label: string;
  icon: LucideIcon;
  end: boolean;
  featured?: boolean;
}) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `footer-link${isActive ? " is-active" : ""}${
        featured ? " is-home" : ""
      }`
    }
    aria-label={`Go to ${label}`}
  >
    {featured ? (
      <span className="footer-home-icon">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
      </span>
    ) : (
      <Icon size={24} strokeWidth={1} aria-hidden="true" />
    )}
    <span className="footer-link-label">
      {featured && (
        <span className="footer-home-prompt" aria-hidden="true">
          ~/
        </span>
      )}
      {label}
    </span>
  </NavLink>
);

type LinksSheetProps = {
  onClose: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
  dialogRef: React.RefObject<HTMLDivElement | null>;
};

const LinksSheet = ({
  onClose,
  closeButtonRef,
  dialogRef,
}: LinksSheetProps) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const scrollToTop = () => {
    document.querySelector<HTMLElement>(".main-content")?.scrollTo?.({
      top: 0,
      behavior: "smooth",
    });
    onClose();
  };

  return (
    <div
      className="footer-sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="footer-links-title"
      ref={dialogRef}
    >
      <header className="footer-sheet-head">
        <div>
          <span className="footer-sheet-eyebrow">~/links</span>
          <h2 id="footer-links-title">Links &amp; contact</h2>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          className="footer-sheet-close"
          onClick={onClose}
          aria-label="Close links"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </header>

      <div className="footer-sheet-group">
        <p className="footer-sheet-label">Contact</p>
        <div className="footer-email-row">
          <a className="footer-sheet-link" href={`mailto:${EMAIL}`}>
            <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
            <span className="footer-sheet-copy">
              <strong>Email</strong>
              <em>{EMAIL}</em>
            </span>
          </a>
          <button
            type="button"
            className="footer-copy-button"
            onClick={copyEmail}
            aria-label="Copy email address"
          >
            {copied ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Copy size={18} aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <p className="footer-copy-status" role="status" aria-live="polite">
          {copied ? "Email copied to clipboard." : ""}
        </p>
      </div>

      <div className="footer-sheet-group">
        <p className="footer-sheet-label">Elsewhere</p>
        <a
          className="footer-sheet-link"
          href="https://github.com/shaun-j-barreto"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="footer-sheet-copy">
            <strong>GitHub</strong>
            <em>Code, experiments, and this site</em>
          </span>
        </a>
        <a
          className="footer-sheet-link"
          href="https://www.linkedin.com/in/shaun-barreto/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="footer-sheet-copy">
            <strong>LinkedIn</strong>
            <em>Work history and contact</em>
          </span>
        </a>
      </div>

      <div className="footer-sheet-group">
        <p className="footer-sheet-label">Documents</p>
        <a
          className="footer-sheet-link"
          href="/shaun_j_barreto_CV_2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="footer-sheet-copy">
            <strong>Résumé</strong>
            <em>Open or download the PDF</em>
          </span>
        </a>
        <button
          type="button"
          className="footer-sheet-link footer-sheet-button"
          onClick={scrollToTop}
        >
          <ChevronUp size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="footer-sheet-copy">
            <strong>Back to top</strong>
            <em>Return to the top of this page</em>
          </span>
        </button>
      </div>
    </div>
  );
};

const Footer = () => {
  const [showLinks, setShowLinks] = useState(false);
  const linksButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showLinks) return;

    window.dispatchEvent(new Event("portfolio:modal-open"));
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setShowLinks(false);
        linksButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])'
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
  }, [showLinks]);

  const closeSheet = () => {
    setShowLinks(false);
    linksButtonRef.current?.focus();
  };

  return (
    <>
      <div className="footer-layout">
        <nav className="footer-dock" aria-label="Footer navigation">
          {footerNav.map((item) => (
            <FooterNavItem key={item.to} {...item} />
          ))}
        </nav>

        <VisitorCount />

        <div className="footer-actions">
          <button
            ref={linksButtonRef}
            type="button"
            className="footer-action"
            onClick={() => setShowLinks((open) => !open)}
            aria-haspopup="dialog"
            aria-expanded={showLinks}
            aria-label="Open links and contact"
          >
            <Link2
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
              data-testid="links-icon"
            />
            <span className="footer-action-label">Links</span>
          </button>

          <a
            className="footer-action"
            href="/shaun_j_barreto_CV_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View résumé"
          >
            <FileUser
              size={20}
              strokeWidth={1.5}
              aria-hidden="true"
              data-testid="resume-icon"
            />
            <span className="footer-action-label">Résumé</span>
          </a>
        </div>
      </div>

      {showLinks && (
        <div
          className="footer-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSheet();
          }}
        >
          <LinksSheet
            onClose={closeSheet}
            closeButtonRef={closeButtonRef}
            dialogRef={dialogRef}
          />
        </div>
      )}
    </>
  );
};

export default Footer;
