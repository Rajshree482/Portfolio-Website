import React, { useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Terminal, Sparkles, Filter } from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ProjectDrawer from './ProjectDrawer';
import LongPressVault from './LongPressVault';
import VelocityTicker from './VelocityTicker';

export default function InteractiveProjects({ onShowToast }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Full-Stack & AI', 'UI/UX & Web', 'IoT & Hardware', 'Civic Systems', 'Academic Systems'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase().includes(activeCategory.toLowerCase()));

  const flagships = projectsData.filter((p) => p.flagship);
  const archive = filteredProjects.filter((p) => !p.flagship);

  const tickerKeywords = [
    "STADIUMOS",
    "CODEXPLAIN",
    "TEMPMENT (DIVERSION 2K26)",
    "SIH 2026 TOP 50",
    "ITER — SOA UNIVERSITY",
    "GDG ON CAMPUS ITER",
    "INAMIGOS FOUNDATION",
    "GEMINI IT SERVICES",
    "VIRTUAL SHOWREEL",
    "SRISHTI ART CLUB"
  ];

  return (
    <section id="proof" className="py-24 bg-[#2B0E13] text-[#F5EFE8] border-b border-[#C79A7E]/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#C79A7E]/30 pb-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
            Chapter 03 ✦ The Proof
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#CEBBB1]">
            Engineering &amp; System Artifacts
          </span>
        </div>

        {/* Section Masthead (Mirroring the Reference's Featured Work Banner) */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 text-xs font-mono tracking-widest text-[#C79A7E] uppercase mb-2">
            <span>✦</span>
            <span>Featured Case Studies</span>
            <span>✦</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F5EFE8] font-normal uppercase tracking-tight">
            Selected Works
          </h2>
          <p className="font-sans text-sm text-[#CEBBB1] mt-3">
            Real software systems, hardware prototypes, and civic platforms built with deterministic guarantees. Click any project to inspect the technical dossier.
          </p>
        </div>

        {/* 4 Flagship Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {flagships.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-[#1B070B] border border-[#C79A7E]/30 hover:border-[#C79A7E] transition-all p-8 flex flex-col justify-between"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-[#C79A7E]/20 pb-4 mb-6 text-xs font-mono">
                  <span className="text-[#C79A7E] uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-[#CEBBB1]">
                    {project.period}
                  </span>
                </div>

                {/* Architectural Schematic Preview (Bespoke SVG Diagrams, No Stock AI Mockups) */}
                <div className="aspect-[16/9] w-full bg-[#2B0E13] border border-[#C79A7E]/20 mb-6 p-4 flex flex-col justify-between relative overflow-hidden group-hover:border-[#C79A7E]/50 transition-colors">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#C79A7E]">
                    <span>FIG. 0{idx + 1} — ARCHITECTURE</span>
                    <span className="opacity-60">SLA: DETERMINISTIC</span>
                  </div>

                  {/* Dynamic Abstract Blueprint Layout */}
                  {project.id === 'stadiumos' && (
                    <div className="my-auto space-y-2 font-mono text-[10px]">
                      <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] flex items-center justify-between">
                        <span className="text-[#F5EFE8]">Gate Gateways (1–12)</span>
                        <span className="text-emerald-400">100% Operational</span>
                      </div>
                      <div className="text-center text-[#C79A7E]">↓ State Machine Telemetry</div>
                      <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] flex items-center justify-between">
                        <span className="text-[#F5EFE8]">Gemini Predictive Agent</span>
                        <span className="text-[#C79A7E]">Zero Hallucinations</span>
                      </div>
                    </div>
                  )}

                  {project.id === 'codexplain' && (
                    <div className="my-auto space-y-2 font-mono text-[10px]">
                      <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] text-[#F5EFE8]">
                        def solve(graph): # AST Python Parse
                      </div>
                      <div className="text-center text-[#C79A7E]">↓ Bilingual Pedagogical Prompt</div>
                      <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] text-[#CEBBB1]">
                        सरल हिंदी / Simple English Line-by-Line Breakdown
                      </div>
                    </div>
                  )}

                  {project.id === 'tempment' && (
                    <div className="my-auto space-y-2 font-mono text-[10px]">
                      <div className="flex justify-between p-2 border border-[#C79A7E]/40 bg-[#1B070B]">
                        <span className="text-[#F5EFE8]">ESP32 Sensor Array</span>
                        <span className="text-[#C79A7E]">Occupancy Telemetry</span>
                      </div>
                      <div className="text-center text-[#C79A7E]">↓ 36h Scikit-Learn Regression</div>
                      <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] text-[#F5EFE8]">
                        Proactive HVAC Pre-Cooling Model
                      </div>
                    </div>
                  )}

                  {project.id === 'sih2026' && (
                    <div className="my-auto space-y-2 font-mono text-[10px]">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] text-center">
                          <span className="text-[#F5EFE8] block font-medium">CivicTrust AI</span>
                          <span className="text-[9px] text-[#CEBBB1]">Instagram Feed UI</span>
                        </div>
                        <div className="p-2 border border-[#C79A7E]/40 bg-[#1B070B] text-center">
                          <span className="text-[#F5EFE8] block font-medium">Confluence</span>
                          <span className="text-[9px] text-[#CEBBB1]">Guild Student Board</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#CEBBB1]">
                    <span>STATUS: VERIFIED</span>
                    <span className="text-[#C79A7E]">EXAMINE DOSSIER →</span>
                  </div>
                </div>

                {/* Card Title & Problem */}
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5EFE8] mb-1 group-hover:text-[#C79A7E] transition-colors">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#C79A7E] uppercase tracking-wider mb-3">
                  {project.subtitle}
                </p>
                <p className="font-sans text-sm text-[#CEBBB1] leading-relaxed mb-6">
                  {project.problem}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-[#C79A7E]/20 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 bg-[#2B0E13] border border-[#C79A7E]/30 text-[#CEBBB1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-[#C79A7E] group-hover:text-[#F5EFE8] transition-colors">
                  <span>Read Dossier</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Feature: Long Press Verification Vault with Motion press() */}
        <LongPressVault onShowToast={onShowToast} />

        {/* Feature: Velocity-Linked Continuous Marquee Ticker */}
        <div className="my-16">
          <VelocityTicker items={tickerKeywords} baseVelocity={1.5} />
        </div>

        {/* Project Archive Section */}
        <div className="border-t border-[#C79A7E]/30 pt-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E] block mb-1">
                Index of Additional Systems
              </span>
              <h3 className="font-serif text-3xl text-[#F5EFE8]">
                Technical Project Archive
              </h3>
            </div>

            {/* Square Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all border ${
                    activeCategory === cat
                      ? 'bg-[#C79A7E] text-[#1B070B] border-[#C79A7E]'
                      : 'bg-transparent text-[#CEBBB1] border-[#C79A7E]/30 hover:border-[#C79A7E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Archive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archive.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedProject(item)}
                className="p-6 bg-[#1B070B] border border-[#C79A7E]/30 hover:border-[#C79A7E] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#C79A7E] mb-3">
                    <span>{item.category}</span>
                    <span className="text-[#CEBBB1]">{item.period}</span>
                  </div>
                  <h4 className="font-serif text-xl text-[#F5EFE8] mb-1">
                    {item.title}
                  </h4>
                  <p className="font-mono text-[11px] text-[#C79A7E] mb-3">
                    {item.subtitle}
                  </p>
                  <p className="font-sans text-xs text-[#CEBBB1] leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#C79A7E]/20">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 bg-[#2B0E13] border border-[#C79A7E]/20 text-[#CEBBB1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide-Over Dossier Modal */}
      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
