import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

const TOAST_EVENT = "campusride:mobile-toast";
const AUTO_DISMISS_MS = 3500;
const EXIT_ANIMATION_MS = 220;

export function emitMobileToast(message, type = "info") {
  if (typeof window === "undefined" || !message) return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { message: String(message).trim(), type },
    })
  );
}

const ICON_BY_TYPE = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export default function MobileToastContainer() {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});

  const dismissToast = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      if (timersRef.current[id]) {
        window.clearTimeout(timersRef.current[id]);
        delete timersRef.current[id];
      }
    }, EXIT_ANIMATION_MS);
  }, []);

  const pushToast = useCallback(
    (message, type = "info") => {
      const cleanMsg = String(message || "").trim();
      if (!cleanMsg) return;

      setToasts((prev) => {
        const existing = prev.find(
          (t) => t.message === cleanMsg && t.type === type && !t.exiting
        );
        if (existing) {
          if (timersRef.current[existing.id]) {
            window.clearTimeout(timersRef.current[existing.id]);
          }
          timersRef.current[existing.id] = window.setTimeout(
            () => dismissToast(existing.id),
            AUTO_DISMISS_MS
          );
          return prev;
        }

        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        timersRef.current[id] = window.setTimeout(
          () => dismissToast(id),
          AUTO_DISMISS_MS
        );

        const next = [...prev.slice(-2), { id, message: cleanMsg, type, exiting: false }];
        return next;
      });
    },
    [dismissToast]
  );

  useEffect(() => {
    const handler = (e) => {
      const { message, type } = e.detail || {};
      pushToast(message, type || "info");
    };
    window.addEventListener(TOAST_EVENT, handler);
    return () => {
      window.removeEventListener(TOAST_EVENT, handler);
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, [pushToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="mobile-toast-region" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => {
        const Icon = ICON_BY_TYPE[toast.type] || Info;
        return (
          <div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            className={`mobile-toast mobile-toast-${toast.type} ${
              toast.exiting ? "is-exiting" : ""
            }`}
          >
            <span className="mobile-toast-icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <span className="mobile-toast-text">{toast.message}</span>
            <button
              type="button"
              className="mobile-toast-close"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
