import { useEffect } from "react";
import { createPortal } from "react-dom";

function Modal({ isOpen, onClose, title, footer, children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-100 grid place-items-center bg-ink/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-[min(700px,100%)] overflow-auto rounded-[26px] border-[3px] border-ink bg-bg p-5 text-center shadow-[0_8px_0_rgba(0,0,0,.25)] md:p-7"
      >
        <h2 id="modal-title" className="mb-4 text-3xl font-extrabold">
          {title}
        </h2>
        <div>{children}</div>
        {footer && <div className="mt-5 flex justify-center gap-3">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

export default Modal;