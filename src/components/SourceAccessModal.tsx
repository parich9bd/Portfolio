import { ArrowUpRight, LockKeyhole, Mail, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { site } from "../data/site";

type SourceAccessModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function SourceAccessModal({
  open,
  onClose,
}: SourceAccessModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]') ?? []);
    focusable()[0]?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const subject = "GitHub source code access request";
  const body =
    "Hello Parichehr,\n\nI would like to request access to your private source code.\n\nMy name and role:\nReason for access:\n\nThank you.";

  return (
    <div
      className="source-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="source-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="source-modal-title"
      >
        <button
          type="button"
          className="source-modal__close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={19} aria-hidden="true" />
        </button>

        <div className="source-modal__icon">
          <LockKeyhole size={25} aria-hidden="true" />
        </div>

        <span className="source-modal__eyebrow">RESTRICTED ACCESS</span>

        <h3 id="source-modal-title">Private Source Code</h3>

        <p>
          If you are a recruiter or potential employer interested in reviewing
          project source code, you can request access by email.
        </p>

        <a
          className="source-modal__request"
          href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
        >
          <Mail size={17} aria-hidden="true" />
          Request Access
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <span className="source-modal__note">
          Access requests are reviewed individually.
        </span>
      </section>
    </div>
  );
}