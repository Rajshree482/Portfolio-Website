import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-Over Dossier Panel */}
      <div className="relative w-full max-w-2xl bg-[#1B070B] text-[#F5EFE8] border-l border-[#C79A7E]/40 h-full overflow-y-auto p-8 sm:p-12 z-10 space-y-8 shadow-2xl">
        {/* Top Controls */}
        <div className="flex items-center justify-between border-b border-[#C79A7E]/30 pb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
            Case Study Dossier ✦ {project.period}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#CEBBB1] hover:text-[#F5EFE8] border border-[#C79A7E]/30 hover:border-[#F5EFE8] transition-colors"
            aria-label="Close case study drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title & Category */}
        <div>
          <span className="inline-block px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest bg-[#2B0E13] border border-[#C79A7E]/40 text-[#C79A7E] mb-3">
            {project.category}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5EFE8] leading-tight">
            {project.title}
          </h2>
          <p className="font-mono text-xs text-[#C79A7E] uppercase tracking-wider mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-[#C79A7E]/20">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-1 bg-[#2B0E13] border border-[#C79A7E]/30 text-[#CEBBB1]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Section 1: The Problem */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
            01 / The Core Problem
          </h3>
          <p className="font-sans text-sm text-[#CEBBB1] leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Section 2: Before vs. After */}
        {project.beforeAfter && (
          <div className="space-y-2 p-5 bg-[#2B0E13] border border-[#C79A7E]/40">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#C79A7E] flex items-center gap-2">
              <span>02 / System &amp; Design Shift</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C79A7E]" />
            </h3>
            <p className="font-sans text-sm text-[#F5EFE8] leading-relaxed">
              {project.beforeAfter}
            </p>
          </div>
        )}

        {/* Section 3: Architecture & Scoping */}
        <div className="space-y-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
            03 / Architecture &amp; Scoping Decisions
          </h3>
          <p className="font-sans text-sm text-[#CEBBB1] leading-relaxed">
            {project.approach}
          </p>
          {project.architecture && (
            <p className="font-mono text-xs text-[#C79A7E]/90 bg-[#2B0E13]/60 p-3 border-l-2 border-[#C79A7E] leading-relaxed mt-2">
              {project.architecture}
            </p>
          )}
        </div>

        {/* Section 4: Verified Outcome */}
        <div className="space-y-2 border-t border-[#C79A7E]/20 pt-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#C79A7E] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C79A7E]" />
            <span>04 / Verified Outcome</span>
          </h3>
          <p className="font-sans text-sm text-[#F5EFE8] leading-relaxed">
            {project.outcome}
          </p>
        </div>

        {/* Drawer Footer Close Action */}
        <div className="pt-6 border-t border-[#C79A7E]/30 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#C79A7E] text-[#1B070B] font-mono text-xs uppercase tracking-wider hover:bg-[#F5EFE8] transition-colors"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
