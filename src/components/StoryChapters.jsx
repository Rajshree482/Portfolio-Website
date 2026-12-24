import React from 'react';
import { Eye, ShieldCheck, HeartHandshake } from 'lucide-react';
import TextReveal from './TextReveal';

export default function StoryChapters() {
  const principles = [
    {
      index: "01",
      icon: Eye,
      title: "Hyper-Observant Observation",
      subtitle: "Catching structural friction before committing code",
      body: "My engineering begins with meticulous auditing. Whether evaluating partner NGO websites in Figma at InAmigos Foundation or identifying data structure bottlenecks during my Python internship at Gemini IT, I diagnose friction points early. Attention to subtle details prevents cascading errors later in development."
    },
    {
      index: "02",
      icon: ShieldCheck,
      title: "Rational, Fault-Tolerant Architecture",
      subtitle: "Deterministic rules first; generative intelligence where appropriate",
      body: "In high-stakes systems like StadiumOS, deterministic validation gates safety protocols so generative agents never hallucinate emergency alerts. In time-pressured environments like the 36-hour Diversion 2K26 hackathon, our team deliberately constrained TempMent to an office model and cut a faulty hardware sensor to ensure reliable demo execution."
    },
    {
      index: "03",
      icon: HeartHandshake,
      title: "Directness Balanced by Empathy",
      subtitle: "Clarity without friction; listening before proposing solutions",
      body: "I am inherently direct and value honesty, a trait I deliberately balance by listening to teammates first and framing technical critique constructively. Developed while drafting high-retention video scripts for Virtual Showreel and managing technical documentation under pressure for GDG on Campus ITER."
    }
  ];

  return (
    <section id="philosophy" className="py-24 bg-[#F5EFE8] border-b border-[#EAE0D4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0D4] pb-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#7E2633]">
            Chapter 02 ✦ The Philosophy
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#66494E]">
            How I Think &amp; Build
          </span>
        </div>

        {/* Scroll-Linked Text Reveal Quote Block */}
        <div className="mb-20 max-w-4xl border-l-2 border-[#7E2633] pl-6 sm:pl-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#7E2633] block mb-2">
            ✦ Scroll-Linked Editorial Reading Experience ✦
          </span>
          <TextReveal text="I believe software is defined not by how much code is written, but by how cleanly unnecessary complexity is stripped away. When rigorous engineering bridges with human empathy, complex workflows transform into effortless digital intuition." />
        </div>

        {/* Sticky Scrollytelling Two-Column Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Thesis Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 border border-[#C79A7E] text-[#7E2633] inline-block">
              Core Working Thesis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#280F14] leading-[1.1] font-normal">
              Detail-obsessed engineering, tempered by creative empathy.
            </h2>
            <p className="font-sans text-sm text-[#66494E] leading-relaxed">
              Software is rarely limited by syntax; it is constrained by clarity of thought, honesty in scoping, and the ability to collaborate under pressure without friction.
            </p>
            <div className="p-4 bg-[#EAE0D4]/50 border border-[#EAE0D4] text-xs font-mono text-[#280F14] space-y-1">
              <div>✦ Observation → Diagnosis</div>
              <div>✦ Scoping → Deterministic Execution</div>
              <div>✦ Review → Empathetic Synthesis</div>
            </div>
          </div>

          {/* Right Fey-Style Sticky Card Stack */}
          <div className="lg:col-span-7 space-y-8 relative">
            {principles.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.index}
                  className="sticky top-28 p-8 bg-[#F5EFE8] border border-[#280F14] shadow-md transition-all relative"
                  style={{ zIndex: idx + 1 }}
                >
                  <div className="flex items-center justify-between border-b border-[#EAE0D4] pb-4 mb-4">
                    <span className="font-mono text-xs tracking-widest text-[#7E2633]">
                      PRINCIPLE {item.index} / 03
                    </span>
                    <IconComponent className="w-4 h-4 text-[#7E2633]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#280F14] mb-1">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#7E2633] mb-4 uppercase tracking-wider">
                    {item.subtitle}
                  </p>
                  <p className="font-sans text-sm text-[#66494E] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
