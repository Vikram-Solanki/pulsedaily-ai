import React from 'react';
import { UserRole } from '../types';

interface TopAppBarProps {
  currentRole: UserRole;
  onOpenRoleModal: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  unreadAlertCount: number;
  onToggleAlertRadar: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  currentRole,
  onOpenRoleModal,
  searchQuery,
  onSearchChange,
  unreadAlertCount,
  onToggleAlertRadar
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#DADCE0]">
      <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between gap-4">
        {/* Left: 4-color Google dots + "PulseDaily" wordmark (single-line, never stacks or clips) */}
        <div className="flex items-center gap-3 shrink-0 select-none whitespace-nowrap">
          {/* Official 4-color Google dots */}
          <div className="flex items-center gap-1 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4285F4]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]"></span>
          </div>
          <span className="text-xl font-bold text-[#202124] tracking-tight whitespace-nowrap">
            PulseDaily
          </span>
        </div>

        {/* Center: Wide pill-shaped search bar */}
        <div className="flex-1 max-w-xl mx-4 hidden sm:flex items-center">
          <div className="w-full bg-[#F1F3F4] rounded-full px-4 py-2 border border-transparent hover:border-[#DADCE0] focus-within:border-[#1A73E8] focus-within:bg-white flex items-center gap-2.5 transition-all">
            <span className="material-symbols-outlined text-[#5F6368] text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search AI topics, models, or sources..."
              className="w-full bg-transparent border-0 p-0 text-[#202124] text-sm placeholder:text-[#5F6368] focus:ring-0 focus:outline-none"
            />
            <kbd className="hidden md:inline-block bg-[#E8EAED] text-[#5F6368] text-[11px] px-2 py-0.5 rounded font-mono border border-[#DADCE0] whitespace-nowrap">
              Ctrl+K
            </kbd>
          </div>
        </div>

        {/* Right: Role selector pill + Alert bell + Google SSO avatar */}
        <div className="shrink-0 flex items-center gap-2.5 whitespace-nowrap">
          {/* Compact Role Lens selector pill ("Software Engineer ▾") */}
          <button
            onClick={onOpenRoleModal}
            className="flex items-center gap-1 bg-[#E8F0FE] text-[#1A73E8] rounded-full px-3 py-1.5 text-xs font-semibold hover:bg-[#D2E3FC] transition-colors whitespace-nowrap select-none"
            title="Switch your professional role impact lens"
          >
            <span>{currentRole} ▾</span>
          </button>

          {/* Breaking Alert Bell icon button with #D93025 active dot */}
          <div className="relative shrink-0">
            <button
              onClick={onToggleAlertRadar}
              className="p-2 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] transition-colors flex items-center justify-center"
              aria-label="Breaking Alerts"
              title="View Breaking Alert Radar"
            >
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            {unreadAlertCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#D93025] ring-2 ring-white"></span>
            )}
          </div>

          {/* Google SSO Profile Avatar Chip ("Alex Rivera") */}
          <div className="flex items-center gap-2 pl-1.5 border-l border-[#DADCE0] shrink-0">
            <div
              className="flex items-center gap-2 bg-[#F8F9FA] border border-[#DADCE0] hover:border-[#BDC1C6] rounded-full pl-1 pr-3 py-1 cursor-pointer transition-colors whitespace-nowrap"
              title="Signed in with Google SSO as Alex Rivera"
            >
              {/* Google G Identity + Avatar Circle */}
              <div className="relative w-7 h-7 rounded-full bg-[#1A73E8] flex items-center justify-center text-white text-xs font-semibold select-none shrink-0">
                AR
                {/* 4-color mini Google G badge indicator */}
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-white flex items-center justify-center shadow-xs">
                  <svg className="w-2.5 h-2.5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </span>
              </div>
              <span className="text-xs font-medium text-[#202124] hidden md:inline whitespace-nowrap">
                Alex Rivera
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
