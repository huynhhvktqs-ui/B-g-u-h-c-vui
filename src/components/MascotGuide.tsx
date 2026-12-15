import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface MascotGuideProps {
  message: string;
  mood?: 'happy' | 'cheer' | 'encourage';
  onSpeak?: () => void;
  compact?: boolean;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  message,
  mood = 'happy',
  onSpeak,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div
        className={`relative shrink-0 rounded-3xl overflow-hidden border-2 border-amber-300 bg-sky-100 shadow-sm ${
          compact ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-24 h-24 sm:w-28 sm:h-28'
        } ${mood === 'cheer' ? 'animate-celebrate' : 'animate-float-gentle'}`}
      >
        {!imgError ? (
          <img
            src="/src/assets/images/mascot_sunny_bear_1797337732568.jpg"
            alt="Gấu Sunny hướng dẫn"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-800 font-display font-bold text-xl">
            Gấu
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 bg-white border-2 border-sky-200 rounded-3xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-sky-700 mb-0.5">Gấu Sunny</p>
          <p className="text-sm sm:text-base font-bold text-slate-800 leading-snug">{message}</p>
        </div>

        {onSpeak && (
          <button
            type="button"
            onClick={onSpeak}
            aria-label="Nghe đọc hướng dẫn"
            className="tactile-card shrink-0 min-w-[48px] min-h-[48px] rounded-2xl bg-sky-500 hover:bg-sky-600 text-white border-b-4 border-sky-700 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 cursor-pointer"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
};
