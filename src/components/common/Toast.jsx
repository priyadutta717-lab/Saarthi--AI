import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast() {
  const { toasts, removeToast } = useApp();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon = <CheckCircle2 className="w-5 h-5 text-[#D94693] shrink-0" />;
        let borderClass = "border-[#F8D6E8] bg-white text-[#29213A]";

        if (toast.type === 'error') {
          icon = <AlertCircle className="w-5 h-5 text-[#E11D48] shrink-0" />;
          borderClass = "border-[#FECDD3] bg-white text-[#29213A]";
        } else if (toast.type === 'info') {
          icon = <Info className="w-5 h-5 text-[#8B5CF6] shrink-0" />;
          borderClass = "border-[#E9D9F4] bg-white text-[#29213A]";
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-soft-lg backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${borderClass}`}
          >
            {icon}
            <div className="flex-1 text-xs sm:text-sm font-semibold leading-snug">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#756D7A] hover:text-[#29213A] p-0.5 rounded-lg"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
