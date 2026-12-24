import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Contact({ onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.contacts.email);
    setCopied(true);
    if (onShowToast) {
      onShowToast(`Copied ${profileData.contacts.email} to clipboard.`);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
    if (onShowToast) {
      onShowToast("Message received. Thank you for your inquiry, Rajshree will respond shortly.");
    }
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSent(false), 5000);
  };

  return (
    <footer id="connect" className="bg-[#2B0E13] text-[#F5EFE8] pt-24 pb-12 border-t border-[#C79A7E]/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#C79A7E]/30 pb-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E]">
            Chapter 06 ✦ The Next Chapter
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-[#CEBBB1]">
            Direct Collaboration
          </span>
        </div>

        {/* Closing Headline (Mirroring Reference Design) */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F5EFE8] uppercase tracking-tight max-w-2xl">
            Let's create something extraordinary.
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-[#C79A7E] mt-2">
            Available for Engineering Roles, UI/UX Consultations &amp; Collaborative Research
          </p>
        </div>

        {/* Three-Column Editorial Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Column 1: Circular Architectural Vignette & Let's Connect Stamp */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
            <div className="relative w-48 h-48 rounded-full border border-[#C79A7E] p-1.5 overflow-hidden bg-[#1B070B]">
              <img
                src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
                alt="Rajshree Balsamant"
                className="w-full h-full object-cover rounded-full mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-[#2B0E13]/40 flex items-center justify-center">
                <span className="font-script text-4xl text-[#F5EFE8] drop-shadow-md select-none">
                  Let's Connect
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2 w-full text-xs font-mono">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#CEBBB1]">
                <MapPin className="w-3.5 h-3.5 text-[#C79A7E]" />
                <span>Bhubaneswar, Odisha, India</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2 text-[#CEBBB1]">
                <Mail className="w-3.5 h-3.5 text-[#C79A7E]" />
                <span>{profileData.contacts.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 border border-[#C79A7E] text-[#C79A7E] hover:bg-[#C79A7E] hover:text-[#1B070B] transition-all uppercase tracking-wider text-[11px]"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Email Copied" : "Copy Email Address"}</span>
              </button>
            </div>
          </div>

          {/* Column 2: Direct Message Inquiry Form */}
          <div className="lg:col-span-5 bg-[#1B070B] border border-[#C79A7E]/40 p-8 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C79A7E] block border-b border-[#C79A7E]/20 pb-2">
              Direct Communication Channel
            </span>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#CEBBB1] mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Ananya Sen"
                  className="w-full bg-[#2B0E13] border border-[#C79A7E]/40 px-3.5 py-2.5 text-xs text-[#F5EFE8] placeholder-[#CEBBB1]/40 focus:border-[#C79A7E] transition-colors rounded-none outline-none font-sans"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#CEBBB1] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. ananya@company.com"
                  className="w-full bg-[#2B0E13] border border-[#C79A7E]/40 px-3.5 py-2.5 text-xs text-[#F5EFE8] placeholder-[#CEBBB1]/40 focus:border-[#C79A7E] transition-colors rounded-none outline-none font-sans"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#CEBBB1] mb-1">
                  Message / Project Brief
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline the project scope, engineering requirements, or inquiry..."
                  className="w-full bg-[#2B0E13] border border-[#C79A7E]/40 px-3.5 py-2.5 text-xs text-[#F5EFE8] placeholder-[#CEBBB1]/40 focus:border-[#C79A7E] transition-colors rounded-none outline-none font-sans resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#C79A7E] text-[#1B070B] font-mono text-xs uppercase tracking-widest hover:bg-[#F5EFE8] transition-colors border border-[#C79A7E]"
              >
                {formSent ? "Message Dispatched" : "Transmit Message →"}
              </button>
            </form>
          </div>

          {/* Column 3: Editorial Quote & Verification Links */}
          <div className="lg:col-span-3 space-y-8 border-l border-[#C79A7E]/20 pl-0 lg:pl-8">
            <div className="border-l-2 border-[#C79A7E] pl-4">
              <p className="font-serif text-lg text-[#F5EFE8] italic font-normal leading-relaxed">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#C79A7E] block mt-2">
                — Steve Jobs
              </span>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#C79A7E]/20">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#C79A7E] block">
                Professional Channels
              </span>
              <a
                href={profileData.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono text-[#CEBBB1] hover:text-[#F5EFE8] transition-colors border-b border-[#C79A7E]/20 pb-2"
              >
                <span>LinkedIn Network</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C79A7E]" />
              </a>
              <a
                href={profileData.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-mono text-[#CEBBB1] hover:text-[#F5EFE8] transition-colors border-b border-[#C79A7E]/20 pb-2"
              >
                <span>Instagram (@astrate03)</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C79A7E]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Bar: Mantra + Legal Links + No Made With AI Tag */}
        <div className="pt-8 border-t border-[#C79A7E]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#CEBBB1]">
          <div className="tracking-widest uppercase">
            ✦ STRATEGY · ENGINEERING · PURPOSE ✦
          </div>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#F5EFE8] transition-colors underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link to="/terms" className="hover:text-[#F5EFE8] transition-colors underline-offset-4 hover:underline">
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="text-right">
            © 2026 Rajshree Balsamant. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
