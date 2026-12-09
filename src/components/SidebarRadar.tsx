import React from 'react';
import { RadarAlert, SavedArticle } from '../types';
import { BreakingAlertRadar } from './BreakingAlertRadar';
import { AudioBriefCard } from './AudioBriefCard';
import { SavedReadingList } from './SavedReadingList';

interface SidebarRadarProps {
  alerts: RadarAlert[];
  onSelectAlert: (alert: RadarAlert) => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  savedArticles: SavedArticle[];
  onClearSaved: () => void;
  onRemoveSaved: (id: string) => void;
  onViewAllSaved: () => void;
}

export const SidebarRadar: React.FC<SidebarRadarProps> = ({
  alerts,
  onSelectAlert,
  isPlayingAudio,
  onToggleAudio,
  savedArticles,
  onClearSaved,
  onRemoveSaved,
  onViewAllSaved
}) => {
  return (
    <aside className="col-span-12 lg:col-span-4 space-y-5">
      {/* Card 1: Breaking Alert Radar */}
      <BreakingAlertRadar alerts={alerts} onSelectAlert={onSelectAlert} />

      {/* Card 2: 60-Second Executive Audio Brief */}
      <AudioBriefCard isPlaying={isPlayingAudio} onTogglePlay={onToggleAudio} />

      {/* Card 3: Saved Reading List */}
      <SavedReadingList
        savedArticles={savedArticles}
        onClearAll={onClearSaved}
        onRemoveItem={onRemoveSaved}
        onViewAll={onViewAllSaved}
      />
    </aside>
  );
};
