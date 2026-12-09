import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-6 px-6 border-t border-[#DADCE0] bg-[#F8F9FA] mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <span className="text-sm font-bold text-[#202124] tracking-tight">
            PulseDaily AI
          </span>
          <span className="text-[#BDC1C6] hidden sm:inline">•</span>
          <span className="text-xs text-[#5F6368]">
            © {new Date().getFullYear()} PulseDaily AI. Grounded in verified journalism.
          </span>
        </div>

        {/* Footer Navigation */}
        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#5F6368]"
        >
          <a href="#guidelines" className="hover:text-[#1A73E8] transition-colors">
            Editorial Guidelines
          </a>
          <a href="#privacy" className="hover:text-[#1A73E8] transition-colors">
            Gemini Synthesis Privacy
          </a>
          <a href="#terms" className="hover:text-[#1A73E8] transition-colors">
            Terms of Service
          </a>
          <a href="#radar" className="hover:text-[#1A73E8] transition-colors">
            Fact-Check Radar
          </a>
          <a href="#feedback" className="hover:text-[#1A73E8] transition-colors">
            Feedback
          </a>
        </nav>
      </div>
    </footer>
  );
};
