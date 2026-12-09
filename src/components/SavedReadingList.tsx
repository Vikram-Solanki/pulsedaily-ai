import React from 'react';
import { SavedArticle } from '../types';

interface SavedReadingListProps {
  savedArticles: SavedArticle[];
  onClearAll: () => void;
  onRemoveItem: (id: string) => void;
  onViewAll?: () => void;
}

export const SavedReadingList: React.FC<SavedReadingListProps> = ({
  savedArticles,
  onClearAll,
  onRemoveItem,
  onViewAll
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#DADCE0] p-5 shadow-none flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#DADCE0]">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#1A73E8]">
            bookmark
          </span>
          <h3 className="text-sm font-bold text-[#202124] whitespace-nowrap">
            Saved Reading List
          </h3>
          <span className="bg-[#E8F0FE] text-[#1A73E8] text-xs font-semibold px-2 py-0.5 rounded-full">
            {savedArticles.length}
          </span>
        </div>

        {savedArticles.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs text-[#5F6368] hover:text-[#D93025] transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Items list with divide-y divide-[#E8EAED] */}
      {savedArticles.length === 0 ? (
        <div className="py-6 text-center text-xs text-[#5F6368]">
          <p>No bookmarked stories yet.</p>
          <p className="mt-1">Click "Save for later" on any article to build your list.</p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-[#E8EAED]">
          {savedArticles.slice(0, 4).map((item) => (
            <div key={item.id} className="py-2.5 flex flex-col gap-1 group">
              <div className="flex items-start justify-between gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#202124] hover:text-[#1A73E8] transition-colors leading-snug line-clamp-2"
                >
                  {item.title}
                </a>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-[#5F6368] hover:text-[#D93025] p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    close
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-[#5F6368]">
                <span>{item.source}</span>
                <span
                  className={
                    item.progressPercent > 0
                      ? 'text-[#188038] font-medium'
                      : 'text-[#80868B]'
                  }
                >
                  {item.progressPercent > 0
                    ? `${item.progressPercent}% read`
                    : 'Unread'}
                </span>
              </div>

              {item.progressPercent > 0 && (
                <div className="w-full bg-[#E8EAED] h-1 rounded-full overflow-hidden mt-0.5">
                  <div
                    className="bg-[#188038] h-full rounded-full"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {savedArticles.length > 0 && (
        <button
          onClick={onViewAll}
          className="pt-2 text-center text-[#1A73E8] text-xs font-semibold hover:underline"
        >
          View all {savedArticles.length} saved items →
        </button>
      )}
    </div>
  );
};
