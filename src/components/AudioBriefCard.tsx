import React, { useState, useEffect, useRef } from 'react';

interface AudioBriefCardProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  briefText?: string;
}

export const AudioBriefCard: React.FC<AudioBriefCardProps> = ({
  isPlaying,
  onTogglePlay,
  briefText = "Good morning. Here is your 60-second PulseDaily AI executive briefing. Autonomous coding agents have crossed the 65 percent benchmark on SWE-bench Verified. Meanwhile, open-weights mixture-of-experts models match proprietary 70 billion baselines on production inference, cutting hardware costs dramatically. Finally, mechanistic interpretability researchers have discovered specialized reasoning circuits, enabling direct mathematical guardrails against hallucinations."
}) => {
  const [progress, setProgress] = useState(24); // in seconds
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.2);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Web Speech API Integration
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(briefText);
        utterance.rate = playbackSpeed;
        utterance.onend = () => {
          onTogglePlay();
          setProgress(60);
        };
        synthRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      } else {
        window.speechSynthesis.cancel();
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlaying, playbackSpeed, briefText, onTogglePlay]);

  // Timer simulation for scrubber progress
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 60 ? 0 : prev + 1));
      }, 1000 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const cycleSpeed = () => {
    const speeds = [1.0, 1.2, 1.5];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIdx]);
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainder = sec % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-[#DADCE0] p-5 shadow-none flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#1A73E8]">
            headphones
          </span>
          <h3 className="text-sm font-bold text-[#202124] whitespace-nowrap">
            60-Second Executive Audio Brief
          </h3>
        </div>
        <span className="bg-[#F1F3F4] text-[#5F6368] text-[11px] font-mono px-2 py-0.5 rounded font-semibold">
          Daily Digest
        </span>
      </div>

      <p className="text-xs text-[#5F6368] leading-relaxed">
        Summary of top morning stories synthesized by Gemini Nano voice synthesis.
      </p>

      {/* Waveform Visualizer & Playback Container */}
      <div className="bg-[#F8F9FA] rounded-xl p-3.5 border border-[#DADCE0] flex flex-col gap-3">
        {/* Animated Audio Waveform Bars */}
        <div className="flex items-end justify-between h-8 gap-1 px-1">
          {[12, 24, 32, 16, 28, 20, 32, 14, 22, 30, 18, 26, 10, 22, 28, 14].map(
            (height, i) => {
              const active = isPlaying && (i * 4) <= (progress * 1.5) % 64;
              return (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all duration-200 ${
                    active ? 'bg-[#1A73E8]' : 'bg-[#DADCE0]'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(8, (height + (i % 3) * 6)) % 32}px` : `${height}px`
                  }}
                />
              );
            }
          )}
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between pt-1">
          {/* Circular Play / Pause Button in Google Blue */}
          <button
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            className="w-9 h-9 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white flex items-center justify-center transition-colors shadow-none select-none"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          {/* Scrubber Progress Bar */}
          <div className="flex-1 mx-3 flex flex-col gap-1">
            <div className="w-full bg-[#DADCE0] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#1A73E8] h-full rounded-full transition-all duration-300"
                style={{ width: `${(progress / 60) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-[#5F6368]">
              <span>{formatSeconds(progress)}</span>
              <span>1:00</span>
            </div>
          </div>

          {/* Speed Toggle */}
          <button
            onClick={cycleSpeed}
            className="text-xs font-semibold px-2 py-1 bg-[#F1F3F4] hover:bg-[#E8EAED] rounded text-[#202124] transition-colors"
            title="Adjust playback speed"
          >
            {playbackSpeed}x
          </button>
        </div>
      </div>
    </div>
  );
};
