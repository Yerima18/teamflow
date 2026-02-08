"use client";

import { useEffect } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 dark:bg-black/60 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-dark-0 border border-surface-200 dark:border-dark-150 rounded-xl p-6 w-[420px] max-w-[90vw] shadow-lg animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-xl font-medium mb-5">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function ModalField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3.5">
      <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full px-3 py-2 rounded-lg border border-surface-200 dark:border-dark-150 bg-surface-100 dark:bg-dark-100 text-gray-900 dark:text-gray-100 text-sm transition-all font-body";

export const selectClass =
  "w-full px-3 py-2 rounded-lg border border-surface-200 dark:border-dark-150 bg-surface-100 dark:bg-dark-100 text-gray-900 dark:text-gray-100 text-sm font-body cursor-pointer appearance-none";
