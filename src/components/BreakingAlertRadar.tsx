import React from 'react';
import { RadarAlert } from '../types';

interface BreakingAlertRadarProps {
  alerts: RadarAlert[];
  onSelectAlert?: (alert: RadarAlert) => void;
}

export const BreakingAlertRadar: React.FC<BreakingAlertRadarProps> = ({
  alerts,
  onSelectAlert
}) => {
  return (
    <div className="bg-white rounded-2xl border border-[#DADCE0] p-5 shadow-none">
      {/* Header with Red Alert Dot */}
      <div className="flex items-center justify-between pb-3 border-b border-[#DADCE0]">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D93025] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D93025]"></span>
          </span>
          <span className="text-xs font-bold text-[#D93025] uppercase tracking-wider">
            Breaking Alert Radar
          </span>
        </div>
        <span className="material-symbols-outlined text-[#5F6368] text-[18px]">
          radar
        </span>
      </div>

      {/* Urgent ticker list */}
      <div className="flex flex-col divide-y divide-[#E8EAED]">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => onSelectAlert?.(alert)}
            className="py-3 flex flex-col gap-1 cursor-pointer group hover:bg-[#F8F9FA] -mx-2 px-2 rounded-lg transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-[#5F6368]">
              <span
                className={`font-bold ${
                  alert.urgency === 'CRITICAL'
                    ? 'text-[#D93025]'
                    : alert.urgency === 'HARDWARE'
                    ? 'text-[#1A73E8]'
                    : 'text-[#188038]'
                }`}
              >
                {alert.urgency}
              </span>
              <span>{alert.timeAgo}</span>
            </div>
            <p className="text-sm font-medium text-[#202124] group-hover:text-[#1A73E8] transition-colors leading-snug">
              {alert.headline}
            </p>
            <span className="text-[11px] text-[#5F6368]">{alert.source}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
