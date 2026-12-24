import React from 'react';
import { Check, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#1B070B] text-[#F5EFE8] border border-[#C79A7E] px-5 py-4 shadow-2xl flex items-center gap-3 font-mono text-xs max-w-sm">
      <div className="p-1 border border-[#C79A7E] text-[#C79A7E]">
        <Check className="w-3.5 h-3.5" />
      </div>
      <span className="flex-1 leading-tight">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="text-[#CEBBB1] hover:text-[#F5EFE8] ml-2"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
