'use client';

import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

export default function WaterFestivalBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-indigo-900 to-emerald-900 text-white border-b-2 border-amber-400/80 shadow-md z-50">
      {/* ពន្លឺលម្អបែបរាត្រីបុណ្យអុំទូក */}
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-6 right-10 w-28 h-28 bg-emerald-400/20 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          {/* រូបតំណាងទូកង */}
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-amber-400/20 border border-amber-300/60 flex items-center justify-center shrink-0 text-lg sm:text-2xl shadow-inner">
            🛶
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-extrabold px-2 py-0.5 rounded-full">
                <Sparkles size={11} /> អបអរសាទរ
              </span>
              <h2 className="text-xs sm:text-sm md:text-base font-bold text-amber-300 truncate">
                ព្រះរាជពិធីបុណ្យអុំទូក បណ្ដែតប្រទីប និងសំពះព្រះខែ អកអំបុក
              </h2>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-100/95 mt-0.5 line-clamp-2 sm:line-clamp-none">
              ផ្សារដើមកសិកម្ម សូមជូនពរពុកម៉ែបងប្អូនកសិករ និងអតិថិជនទាំងអស់ ធ្វើដំណើរកម្សាន្តប្រកបដោយសុវត្ថិភាព និងទទួលបានភោគផលកសិកម្មសម្បូរហូរហៀរ! 🌕🏮
            </p>
          </div>
        </div>

        {/* ប៊ូតុងបិទផ្ទាំង */}
        <button
          onClick={() => setVisible(false)}
          aria-label="បិទផ្ទាំងអបអរ"
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white transition shrink-0 cursor-pointer"
          title="បិទផ្ទាំងនេះ"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}