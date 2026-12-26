"use client";

import { Check } from "pulsoicon-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-inverse-surface text-inverse-on-surface font-label text-label-sm uppercase shadow-xl animate-toast-in"
    >
      <Check size={15} play className="text-secondary-container shrink-0" />
      <span>{message}</span>
    </div>
  );
}
