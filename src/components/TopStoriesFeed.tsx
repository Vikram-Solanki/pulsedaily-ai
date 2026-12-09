import React from 'react';
import { Story, UserRole } from '../types';
import { StoryCard } from './StoryCard';

interface TopStoriesFeedProps {
  stories: Story[];
  currentRole: UserRole;
  savedStoryIds: Set<string | number>;
  onToggleSave: (story: Story) => void;
  feedTitle?: string;
  sortBy: 'relevance' | 'date';
  onSortChange: (sort: 'relevance' | 'date') => void;
}

export const TopStoriesFeed: React.FC<TopStoriesFeedProps> = ({
  stories,
  currentRole,
  savedStoryIds,
  onToggleSave,
  feedTitle = 'Top stories',
  sortBy,
  onSortChange
}) => {
  return (
    <section className="bg-white rounded-2xl border border-[#DADCE0] p-6 shadow-none">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#DADCE0]">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#1A73E8]">
            newspaper
          </span>
          <h2 className="text-xl font-bold text-[#202124] tracking-tight">
            {feedTitle}
          </h2>
          <span className="text-xs text-[#5F6368] font-normal">
            ({stories.length} {stories.length === 1 ? 'story' : 'stories'})
          </span>
        </div>

        {/* Sort / Filter dropdown */}
        <div className="flex items-center gap-1.5 text-xs text-[#5F6368] font-medium">
          <span>Sort by:</span>
          <button
            onClick={() => onSortChange(sortBy === 'relevance' ? 'date' : 'relevance')}
            className="text-[#1A73E8] hover:underline flex items-center gap-0.5"
          >
            <span>{sortBy === 'relevance' ? 'Ranked by Relevance' : 'Most Recent'}</span>
            <span className="material-symbols-outlined text-[16px]">
              unfold_more
            </span>
          </button>
        </div>
      </div>

      {/* Stories list with divide-y divide-[#E8EAED] */}
      {stories.length === 0 ? (
        <div className="py-12 text-center text-[#5F6368]">
          <span className="material-symbols-outlined text-4xl text-[#BDC1C6] mb-2">
            inbox
          </span>
          <p className="text-base font-medium text-[#202124]">No stories found</p>
          <p className="text-xs mt-1">Try switching tabs or searching for another keyword.</p>
        </div>
      ) : (
        <div className="divide-y divide-[#E8EAED]">
          {stories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              currentRole={currentRole}
              isSaved={savedStoryIds.has(story.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </section>
  );
};
