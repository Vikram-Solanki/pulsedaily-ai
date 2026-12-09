import React from 'react';
import { UserRole } from '../types';

interface BriefingHeaderProps {
  currentRole: UserRole;
  isSyncing: boolean;
  onRefresh: () => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export const BriefingHeader: React.FC<BriefingHeaderProps> = ({
  currentRole,
  isSyncing,
  onRefresh,
  isPlayingAudio,
  onToggleAudio
}) => {
  // Format current date nicely: e.g. "Wednesday, October 24, 2025"
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <section className="max-w-6xl mx-auto px-6 pt-6 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
      {/* Left side: Title + Date + Live status */}
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[28px] font-bold text-[#202124] tracking-tight leading-none">
            Your briefing
          </h1>
          {/* Green "● Live HackerNews API Active" status indicator */}
          <span className="bg-[#E6F4EA] text-[#137333] text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-[#CEEAD6]">
            <span className="w-2 h-2 rounded-full bg-[#188038] animate-pulse"></span>
            ● Live HackerNews API Active
          </span>
        </div>
        <p className="text-sm text-[#5F6368]">
          {formattedDate} • Grounded editorial digests tuned for{' '}
          <span className="text-[#202124] font-medium">{currentRole}</span>
        </p>
      </div>

      {/* Right side: Action pill buttons */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Refresh Feed pill button */}
        <button
          onClick={onRefresh}
          disabled={isSyncing}
          className="border border-[#DADCE0] bg-white hover:bg-[#F8F9FA] active:bg-[#F1F3F4] text-[#1A73E8] rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition-colors disabled:opacity-60 select-none"
        >
          <span
            className={`material-symbols-outlined text-[18px] ${
              isSyncing ? 'animate-spin' : ''
            }`}
          >
            refresh
          </span>
          <span>{isSyncing ? 'Syncing...' : 'Refresh Feed'}</span>
        </button>

        {/* Google Blue pill button "🔊 Listen to Daily Brief (60s)" */}
        <button
          onClick={onToggleAudio}
          className="bg-[#1A73E8] hover:bg-[#1557B0] active:bg-[#0D47A1] text-white rounded-full px-4 py-2 text-sm font-medium flex items-center gap-2 transition-colors shadow-none select-none"
        >
          <span className="material-symbols-outlined text-[18px]">
            {isPlayingAudio ? 'pause' : 'volume_up'}
          </span>
          <span>
            {isPlayingAudio
              ? 'Pause Briefing'
              : '🔊 Listen to Daily Brief (60s)'}
          </span>
        </button>
      </div>
    </section>
  );
};
