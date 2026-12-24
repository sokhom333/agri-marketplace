'use client';

import React, { useState } from 'react';
import { X, Gift } from 'lucide-react';

export default function ChristmasFloatingButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  // ប្រសិនបើអ្នកប្រើចុចខ្វែង (X) វានឹងលុបបាត់ពីអេក្រង់
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 left-3 sm:bottom-6 sm:left-6 z-50 flex flex-col items-start gap-2">
      {/* ផ្ទាំងសារជូនពរដែលលោតឡើងពេលចុចលើប៊ូតុង */}
      {isOpen && (
        <div className="w-64 sm:w-72 bg-gradient-to-br from-red-800 via-red-700 to-emerald-900 text-white p-4 rounded-2xl shadow-2xl border-2 border-amber-300/80 relative animate-in fade-in slide-in-from-bottom-2 duration-200">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="បិទសារជូនពរ"
            className="absolute top-2 right-2 p-1 rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
          >
            <X size={14} />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-2xl">🎄</span>
            <h3 className="font-bold text-amber-300 text-sm">
              រីករាយបុណ្យណូអ៊ែល!
            </h3>
          </div>
          <p className="text-xs text-red-50/95 leading-relaxed">
            ផ្សារដើមកសិកម្ម សូមជូនពរពុកម៉ែបងប្អូនកសិករ និងអតិថិជនទាំងអស់ ជួបតែសេចក្ដីសុខ សុខភាពល្អ និងភាពរីកចម្រើនគ្រប់ក្រុមគ្រួសារ! 🎅✨
          </p>
        </div>
      )}

      {/* ប៊ូតុងអណ្ដែត + ប៊ូតុងខ្វែង (X) សម្រាប់បិទចោល */}
      <div className="relative flex items-center group">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 hover:from-red-700 hover:to-emerald-800 text-white px-3.5 py-2 rounded-full shadow-2xl border-2 border-amber-300/80 font-bold text-xs sm:text-sm cursor-pointer transition transform hover:scale-105 active:scale-95"
        >
          <span className="text-base sm:text-lg animate-bounce">🎅</span>
          <span>រីករាយបុណ្យណូអ៊ែល</span>
          <Gift size={14} className="text-amber-300 hidden sm:inline" />
        </button>

        {/* ប៊ូតុងខ្វែង (X) តូចនៅគែមលើខាងស្តាំ សម្រាប់លុបប៊ូតុងអណ្ដែតនេះចេញ */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsVisible(false);
          }}
          aria-label="បិទប៊ូតុងបុណ្យណូអ៊ែល"
          title="បិទចោល"
          className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 hover:bg-red-600 text-white border border-white flex items-center justify-center shadow-md cursor-pointer transition"
        >
          <X size={11} />
        </button>
      </div>
    </div>
  );
}
