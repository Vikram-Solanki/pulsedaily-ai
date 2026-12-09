import React from 'react';
import { UserRole } from '../types';

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

const ROLES: {
  role: UserRole;
  title: string;
  icon: string;
  description: string;
  example: string;
}[] = [
  {
    role: 'Software Engineer',
    title: 'Software Engineer',
    icon: 'code',
    description: 'Deep dives on frameworks, developer tooling, latency, benchmarks, and CI/CD automation.',
    example: 'Analyzes impacts on daily PR workflows, testing suite generation, and API rate limits.'
  },
  {
    role: 'Product Manager',
    title: 'Product Manager',
    icon: 'view_kanban',
    description: 'Strategic market shifts, roadmap prioritization, feature viability, and sprint velocity.',
    example: 'Highlights competitive differentiators, margin improvements, and user experience shifts.'
  },
  {
    role: 'Founder / Exec',
    title: 'Founder / Exec',
    icon: 'rocket_launch',
    description: 'Capital efficiency, gross margins, enterprise compliance, talent leverage, and moats.',
    example: 'Focuses on vendor risk diversification, proprietary IP protection, and ROI.'
  }
];

export const RoleModal: React.FC<RoleModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <div className="bg-white rounded-2xl border border-[#DADCE0] max-w-lg w-full p-6 shadow-xl flex flex-col gap-4">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#DADCE0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#1A73E8]">
              badge
            </span>
            <h3 className="text-lg font-bold text-[#202124]">
              Select Your Role Impact Lens
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#5F6368] hover:bg-[#F1F3F4] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="text-xs text-[#5F6368]">
          PulseDaily AI tunes the <strong>"Why This Matters for Your Role"</strong> Gemini synthesis box to your exact daily decision loop. Synced with Google SSO profile: <strong>Alex Rivera</strong>.
        </p>

        {/* Roles List */}
        <div className="flex flex-col gap-2.5">
          {ROLES.map((item) => {
            const isSelected = currentRole === item.role;
            return (
              <div
                key={item.role}
                onClick={() => {
                  onSelectRole(item.role);
                  onClose();
                }}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-[#1A73E8] bg-[#E8F0FE]'
                    : 'border-[#DADCE0] hover:bg-[#F8F9FA]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-[#1A73E8] text-white'
                      : 'bg-[#F1F3F4] text-[#5F6368]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {item.icon}
                  </span>
                </div>

                <div className="flex-1 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#202124]">
                      {item.title}
                    </span>
                    {isSelected && (
                      <span className="bg-[#1A73E8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5F6368]">{item.description}</p>
                  <p className="text-[11px] text-[#1A73E8] mt-1 font-medium">
                    {item.example}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
