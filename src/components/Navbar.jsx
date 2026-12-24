import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function Navbar({ cursorMode, onSelectCursorMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const navLinks = [
    { label: "01 Hook", href: "#hook" },
    { label: "02 Philosophy", href: "#philosophy" },
    { label: "03 Proof", href: "#proof" },
    { label: "04 Gallery", href: "#gallery" },
    { label: "05 Disciplines", href: "#disciplines" },
    { label: "06 Journey", href: "#journey" },
    { label: "07 Connect", href: "#connect" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F5EFE8]/95 backdrop-blur-md border-b border-[#EAE0D4] transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Masthead */}
        <div className="flex items-center gap-4">
          <Link to="/" className="group flex flex-col">
            <span className="font-serif text-2xl tracking-wider text-[#280F14] font-medium group-hover:text-[#7E2633] transition-colors">
              RAJSHREE BALSAMANT
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#66494E] uppercase">
              Bhubaneswar, Odisha · 20°17'N 85°49'E
            </span>
          </Link>
        </div>

        {/* Desktop Nav Items & Cursor Controls */}
        {isHome ? (
          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-6">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-mono text-[11px] uppercase tracking-wider text-[#66494E] hover:text-[#7E2633] transition-colors relative py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Interactive Cursor Effect Switcher */}
            <div className="flex items-center gap-1 border-l border-[#EAE0D4] pl-5 text-[10px] font-mono">
              <span className="text-[#66494E] uppercase tracking-wider mr-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#7E2633]" />
                <span>FX:</span>
              </span>
              <button
                type="button"
                onClick={() => onSelectCursorMode('splash')}
                className={`px-2 py-1 transition-all ${
                  cursorMode === 'splash'
                    ? 'bg-[#7E2633] text-[#F5EFE8]'
                    : 'text-[#66494E] hover:text-[#280F14]'
                }`}
                title="Fluid ink cursor simulation"
              >
                Ink
              </button>
              <button
                type="button"
                onClick={() => onSelectCursorMode('ghost')}
                className={`px-2 py-1 transition-all ${
                  cursorMode === 'ghost'
                    ? 'bg-[#7E2633] text-[#F5EFE8]'
                    : 'text-[#66494E] hover:text-[#280F14]'
                }`}
                title="Ethereal ghost trail cursor"
              >
                Trail
              </button>
              <button
                type="button"
                onClick={() => onSelectCursorMode('off')}
                className={`px-2 py-1 transition-all ${
                  cursorMode === 'off'
                    ? 'bg-[#280F14] text-[#F5EFE8]'
                    : 'text-[#66494E] hover:text-[#280F14]'
                }`}
                title="Default editorial cursor"
              >
                Off
              </button>
            </div>

            <a
              href={profileData.contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono tracking-wider px-3 py-1.5 border border-[#280F14] text-[#280F14] hover:bg-[#280F14] hover:text-[#F5EFE8] transition-all ml-2"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        ) : (
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="font-mono text-xs uppercase tracking-wider text-[#66494E] hover:text-[#7E2633] transition-colors"
            >
              ← Return to Portfolio
            </Link>
          </nav>
        )}

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#280F14] border border-[#EAE0D4] hover:border-[#280F14] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAE0D4] bg-[#F5EFE8] px-6 py-6 space-y-4">
          {isHome ? (
            <div className="flex flex-col space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-mono text-xs uppercase tracking-wider text-[#280F14] py-2 border-b border-[#EAE0D4]"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#66494E]">
                <span>Cursor FX:</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => onSelectCursorMode('splash')}
                    className={`px-2 py-1 text-[11px] ${cursorMode === 'splash' ? 'bg-[#7E2633] text-white' : 'border border-[#EAE0D4]'}`}
                  >
                    Ink
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCursorMode('ghost')}
                    className={`px-2 py-1 text-[11px] ${cursorMode === 'ghost' ? 'bg-[#7E2633] text-white' : 'border border-[#EAE0D4]'}`}
                  >
                    Trail
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCursorMode('off')}
                    className={`px-2 py-1 text-[11px] ${cursorMode === 'off' ? 'bg-[#280F14] text-white' : 'border border-[#EAE0D4]'}`}
                  >
                    Off
                  </button>
                </div>
              </div>

              <a
                href={profileData.contacts.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between text-xs font-mono tracking-wider px-4 py-2.5 border border-[#280F14] text-[#280F14] hover:bg-[#280F14] hover:text-[#F5EFE8] transition-all mt-2"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-wider text-[#7E2633] block py-2"
            >
              ← Return to Portfolio
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
