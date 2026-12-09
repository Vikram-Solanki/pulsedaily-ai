import React from 'react';
import { TopicBeat } from '../types';

interface TabBarProps {
  activeTab: TopicBeat;
  onTabChange: (tab: TopicBeat) => void;
  savedCount: number;
}

const TABS: { id: TopicBeat; label: string }[] = [
  { id: 'For you', label: 'For you' },
  { id: 'Following', label: 'Following' },
  { id: 'Agentic AI', label: 'Agentic AI' },
  { id: 'Cloud & Infra', label: 'Cloud & Infra' },
  { id: 'Product & Strategy', label: 'Product & Strategy' },
];

export const TabBar: React.FC<TabBarProps> = ({
  activeTab,
  onTabChange,
  savedCount
}) => {
  return (
    <nav
      aria-label="Google News Section Navigation"
      className="sticky top-16 z-40 bg-white border-b border-[#DADCE0] px-6"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-6 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative py-3.5 px-3 flex items-center gap-1.5 text-sm whitespace-nowrap transition-colors select-none ${
                isActive
                  ? 'text-[#1A73E8] font-semibold'
                  : 'text-[#5F6368] font-medium hover:text-[#202124]'
              }`}
            >
              <span>{tab.label}</span>
              {tab.id === 'Following' && savedCount > 0 && (
                <span className="ml-1 text-[11px] font-semibold px-1.5 py-0.2 rounded-full bg-[#E8F0FE] text-[#1A73E8]">
                  {savedCount}
                </span>
              )}

              {/* 3px rounded Google Blue bottom indicator bar */}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1A73E8] rounded-t-full"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
