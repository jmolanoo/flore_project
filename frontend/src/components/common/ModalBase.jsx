import { useEffect } from "react";
import { motion as Motion } from "framer-motion";

export default function ModalBase({
  children,
  onClose,
  maxWidthClass = "max-w-md",
  title,
  subtitle,
  icon,
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center z-50 px-4 py-6"
      onClick={onClose}
    >
      <Motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
        className={`bg-white rounded-3xl shadow-2xl ring-1 ring-[#9C7696]/15 w-full ${maxWidthClass} relative overflow-hidden`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="cursor-pointer absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 border border-[#EAD9D5] text-gray-500 hover:text-[#9C7696] hover:border-[#9C7696]/40 flex items-center justify-center transition shadow-xs"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          ✕
        </button>

        {title && (
          <div className="bg-[#FFF9F7] border-b border-[#EAD9D5]/70 px-6 py-4 pr-14 flex items-center gap-3">
            {icon && (
              <div className="w-10 h-10 rounded-2xl bg-[#9C7696]/12 text-[#9C7696] flex items-center justify-center shrink-0">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-xl font-bold text-[#9C7696] leading-tight truncate">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">{subtitle}</p>
              )}
            </div>
          </div>
        )}

        <div className="p-6 max-h-[80vh] overflow-y-auto">{children}</div>
      </Motion.div>
    </Motion.div>
  );
}
