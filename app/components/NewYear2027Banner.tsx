'use client';

import React, { useState, useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';

export default function NewYear2027Banner() {
  const [visible, setVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isNewYear: false,
  });

  useEffect(() => {
    const target = new Date('2027-01-01T00:00:00+07:00').getTime();

    const updateCountdown = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isNewYear: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isNewYear: false,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-emerald-950 text-white border-b-2 border-amber-400 shadow-md z-50">
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-400/25 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-6 right-10 w-28 h-28 bg-yellow-300/20 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 relative z-10">
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 flex-1">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-amber-400/20 border border-amber-300/70 flex items-center justify-center shrink-0 text-lg sm:text-2xl shadow-inner mt-0.5 sm:mt-0">
            🎆
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-1.5 flex-wrap mb-1">
              <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                <Sparkles size={12} /> 2026 ➜ 2027
              </span>
            </div>

            <h2 className="text-xs sm:text-sm md:text-base font-bold text-amber-300 leading-snug">
              {timeLeft.isNewYear
                ? 'សួស្តីឆ្នាំថ្មី ២០២៧! Happy New Year 2027!'
                : 'រីករាយពិធីបុណ្យចូលឆ្នាំសកល ២០២៦ ឈានចូល ២០២៧!'}
            </h2>

            <p className="text-[11px] sm:text-xs text-slate-100/95 mt-1 leading-relaxed">
              ផ្សារដើមកសិកម្ម សូមជូនពរពុកម៉ែបងប្អូនកសិករ និងអតិថិជនទាំងអស់ ជួបតែសេចក្ដីសុខ សុខភាពល្អ និងជោគជ័យគ្រប់ភារកិច្ច! 🎉✨
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          {!timeLeft.isNewYear && (
            <div className="grid grid-cols-4 gap-1 bg-black/35 border border-amber-300/40 rounded-xl px-2.5 py-1.5 text-center shrink-0">
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300">{timeLeft.days}</div>
                <div className="text-[9px] text-amber-50/90">ថ្ងៃ</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300">{pad(timeLeft.hours)}</div>
                <div className="text-[9px] text-amber-50/90">ម៉ោង</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300">{pad(timeLeft.minutes)}</div>
                <div className="text-[9px] text-amber-50/90">នាទី</div>
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-amber-300">{pad(timeLeft.seconds)}</div>
                <div className="text-[9px] text-amber-50/90">វិនាទី</div>
              </div>
            </div>
          )}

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
    </div>
  );
}
