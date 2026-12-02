'use client';

import React, { useState } from 'react';
import { X, Award } from 'lucide-react';

export default function KhmerWeddingBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-rose-950 via-red-900 to-amber-900 text-white border-b-2 border-amber-400 shadow-md z-50">
      {/* ពន្លឺលម្អបែបមាសប្រពៃណីខ្មែរ */}
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-6 right-10 w-28 h-28 bg-yellow-300/20 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-start sm:items-center justify-between gap-2.5 relative z-10">
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 flex-1">
          {/* រូបតំណាងមង្គលការប្រពៃណីខ្មែរ */}
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-amber-400/20 border border-amber-300/70 flex items-center justify-center shrink-0 text-lg sm:text-2xl shadow-inner mt-0.5 sm:mt-0">
            👑
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span className="inline-flex items-center gap-1 bg-amber-400 text-rose-950 text-[10px] sm:text-xs font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                <Award size={12} /> មោទនភាពជាតិខ្មែរ
              </span>
            </div>
            
            {/* ចំណងជើងបង្ហាញពេញលេញ មិនកាត់ផ្តាច់ */}
            <h2 className="text-xs sm:text-sm md:text-base font-bold text-amber-300 leading-snug">
              អបអរសាទរ! «អាពាហ៍ពិពាហ៍ប្រពៃណីខ្មែរ» ត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌវប្បធម៌អរូបីនៃមនុស្សជាតិ UNESCO
            </h2>

            {/* អត្ថបទជូនពរបង្ហាញពេញលេញ */}
            <p className="text-[11px] sm:text-xs text-amber-50/95 mt-1 leading-relaxed">
              ផ្សារដើមកសិកម្ម សូមចូលរួមអបអរសាទរ និងថែរក្សាមរតកវប្បធម៌ដ៏ថ្លៃថ្លារបស់ដូនតាខ្មែរឱ្យគង់វង្សជារៀងរហូត! 🇰🇭✨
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