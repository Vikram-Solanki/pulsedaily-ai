import React from 'react';
import { RadarAlert } from '../types';

interface BreakingBannerProps {
  alert: RadarAlert;
  onDismiss: () => void;
  onExplainImpact: () => void;
}

export const BreakingBanner: React.FC<BreakingBannerProps> = ({
  alert,
  onDismiss,
  onExplainImpact
}) => {
  return (
    <div className="bg-[#FCE8E6] border-b border-[#F5C2B8] px-6 py-2.5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-[#202124]">
          <span className="flex items-center gap-1 bg-[#D93025] text-white font-bold px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            Breaking
          </span>
          <span className="font-semibold text-[#D93025] hidden sm:inline">
            [{alert.urgency}]
          </span>
          <span className="font-medium">{alert.headline}</span>
          <span className="text-[#5F6368] hidden md:inline">• {alert.timeAgo}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <button
            onClick={onExplainImpact}
            className="bg-[#1A73E8] hover:bg-[#1557B0] text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 transition-colors shadow-none"
          >
            <span className="material-symbols-outlined text-[14px]">
              auto_awesome
            </span>
            <span>Explain Impact with Gemini</span>
          </button>
          <button
            onClick={onDismiss}
            className="text-[#5F6368] hover:text-[#202124] p-1 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Dismiss banner"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      </div>
    </div>
  );
};
