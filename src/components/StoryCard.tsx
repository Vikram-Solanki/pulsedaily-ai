import React from 'react';
import { Story, UserRole } from '../types';

interface StoryCardProps {
  story: Story;
  currentRole: UserRole;
  isSaved: boolean;
  onToggleSave: (story: Story) => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  story,
  currentRole,
  isSaved,
  onToggleSave
}) => {
  const roleImpactText = story.roleImpact[currentRole] || story.roleImpact['Software Engineer'];

  return (
    <article className="py-6 first:pt-4 last:pb-4 flex flex-col gap-3">
      {/* Publisher line: Favicon/Badge + Publisher Name + Time + Grounded Chip */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {/* Publisher Initials Icon */}
        <div
          className="w-5 h-5 rounded flex items-center justify-center text-[10px] text-white font-bold"
          style={{ backgroundColor: story.publisherColor || '#202124' }}
        >
          {story.publisherInitials}
        </div>
        <span className="font-semibold text-[#202124]">{story.publisher}</span>
        <span className="text-[#5F6368]">• {story.timeAgo}</span>

        {/* Green "✓ Grounded" chip */}
        <span className="bg-[#E6F4EA] text-[#137333] text-[11px] px-2 py-0.5 rounded-full font-medium flex items-center gap-1 border border-[#CEEAD6]">
          <span className="material-symbols-outlined text-[13px]">
            verified
          </span>
          <span>
            {typeof story.groundedSources === 'number'
              ? `✓ Grounded in ${story.groundedSources} sources`
              : `✓ Grounded: ${story.groundedSources}`}
          </span>
        </span>

        {story.isBreaking && (
          <span className="bg-[#FCE8E6] text-[#D93025] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            Breaking
          </span>
        )}
      </div>

      {/* Headline */}
      <a
        href={story.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg md:text-xl font-bold text-[#202124] hover:text-[#1A73E8] transition-colors leading-snug cursor-pointer group flex items-start justify-between gap-3"
      >
        <span>{story.headline}</span>
      </a>

      {/* Gemini TL;DR (3 crisp bullets with spark icon) */}
      <div className="bg-[#F8F9FA] rounded-xl p-3.5 border border-[#DADCE0]">
        <div className="flex items-center gap-1.5 pb-2 text-[#1A73E8] text-xs font-bold tracking-wider uppercase">
          <span className="material-symbols-outlined text-[16px]">
            auto_awesome
          </span>
          <span>Gemini Editorial Synthesis</span>
        </div>
        <ul className="flex flex-col gap-2 text-sm text-[#202124]">
          {story.tldrBullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#1A73E8] font-bold mt-0.5">•</span>
              <span className="leading-relaxed">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Soft blue Material 3 tonal box: "✨ Why this matters for you (<Active Role>)" */}
      <div className="bg-[#E8F0FE] text-[#1A73E8] rounded-xl p-3.5 border border-[#D2E3FC]">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A73E8] uppercase tracking-wider mb-1">
          <span className="material-symbols-outlined text-[16px]">
            psychology
          </span>
          <span>✨ Why this matters for you ({currentRole}):</span>
        </div>
        <p className="text-sm text-[#202124] leading-relaxed">
          {roleImpactText}
        </p>
      </div>

      {/* Action Footer: Save for later, Share, and Full coverage ↗ pills */}
      <div className="flex items-center justify-between pt-1 text-[#5F6368] text-xs">
        <div className="flex items-center gap-2">
          {/* "Save for later" pill */}
          <button
            onClick={() => onToggleSave(story)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors select-none ${
              isSaved
                ? 'bg-[#E8F0FE] text-[#1A73E8] border-[#D2E3FC]'
                : 'bg-white hover:bg-[#F8F9FA] text-[#5F6368] hover:text-[#202124] border-[#DADCE0]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isSaved ? 'bookmark' : 'bookmark_border'}
            </span>
            <span>{isSaved ? 'Saved' : 'Save for later'}</span>
          </button>

          {/* Share pill */}
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: story.headline, url: story.url }).catch(() => {});
              } else {
                navigator.clipboard.writeText(story.url);
                alert('Article link copied to clipboard!');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#F8F9FA] text-[#5F6368] hover:text-[#202124] border border-[#DADCE0] text-xs font-medium transition-colors select-none"
          >
            <span className="material-symbols-outlined text-[16px]">
              share
            </span>
            <span>Share</span>
          </button>
        </div>

        {/* "Full coverage ↗" pill */}
        <a
          href={story.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E8F0FE] hover:bg-[#D2E3FC] text-[#1A73E8] text-xs font-semibold transition-colors whitespace-nowrap select-none"
        >
          <span>Full coverage ({story.coverageCount})</span>
          <span className="material-symbols-outlined text-[14px]">
            open_in_new
          </span>
        </a>
      </div>
    </article>
  );
};
