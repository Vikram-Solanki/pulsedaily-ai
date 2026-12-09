import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';
import { analyzeStoryWithGemini, GeminiStoryAnalysis } from '../services/gemini';

interface GeminiImpactModalProps {
  isOpen: boolean;
  onClose: () => void;
  storyTitle: string;
  currentRole: UserRole;
}

export const GeminiImpactModal: React.FC<GeminiImpactModalProps> = ({
  isOpen,
  onClose,
  storyTitle,
  currentRole
}) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<GeminiStoryAnalysis | null>(null);

  useEffect(() => {
    if (isOpen && storyTitle) {
      setLoading(true);
      analyzeStoryWithGemini(storyTitle, '', currentRole)
        .then((res) => setAnalysis(res))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isOpen, storyTitle, currentRole]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <div className="bg-white rounded-2xl border border-[#DADCE0] max-w-xl w-full p-6 shadow-xl flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#DADCE0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A73E8]">
              auto_awesome
            </span>
            <h3 className="text-lg font-bold text-[#202124]">
              Gemini Impact Analysis
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="py-8 flex flex-col items-center justify-center gap-3 text-[#5F6368]">
            <span className="material-symbols-outlined text-3xl animate-spin text-[#1A73E8]">
              progress_activity
            </span>
            <p className="text-sm font-medium">Synthesizing role-based impact with Gemini...</p>
          </div>
        ) : analysis ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="bg-[#E8F0FE] text-[#1A73E8] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                Active Lens: {currentRole}
              </span>
              {analysis.isBreaking && (
                <span className="bg-[#FCE8E6] text-[#D93025] text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Breaking
                </span>
              )}
            </div>

            <h4 className="text-base font-bold text-[#202124] leading-snug">
              {analysis.headline}
            </h4>

            {/* 3 Crisp Bullets */}
            <div className="bg-[#F8F9FA] rounded-xl p-3.5 border border-[#DADCE0]">
              <div className="text-[#1A73E8] text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  format_list_bulleted
                </span>
                <span>Executive TL;DR (3 Bullets)</span>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-[#202124]">
                {analysis.tldrBullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1A73E8] font-bold mt-0.5">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Role Impact Box */}
            <div className="bg-[#E8F0FE] text-[#1A73E8] rounded-xl p-3.5 border border-[#D2E3FC]">
              <div className="text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  psychology
                </span>
                <span>Why This Matters for {currentRole}:</span>
              </div>
              <p className="text-sm text-[#202124] leading-relaxed">
                {analysis.roleImpact[currentRole]}
              </p>
            </div>
          </div>
        ) : null}

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-[#DADCE0]">
          <button
            onClick={onClose}
            className="bg-[#1A73E8] hover:bg-[#1557B0] text-white px-5 py-2 rounded-full text-sm font-medium transition-colors select-none"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
