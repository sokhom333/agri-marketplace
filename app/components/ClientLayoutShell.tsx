'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import AIChatModal from './AIChatModal';
import NewYear2027Banner from './NewYear2027Banner';

export default function ClientLayoutShell({ children }: { children: React.ReactNode }) {
  const [isAiMenuOpen, setIsAiMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSopOpen, setIsSopOpen] = useState(false);

  // State សម្រាប់ប៊ូតុងអណ្ដែតបុណ្យណូអ៊ែល (អាចបើកសារ និងខ្វែងលុបបាន)
  const [isChristmasVisible, setIsChristmasVisible] = useState(true);
  const [isChristmasOpen, setIsChristmasOpen] = useState(false);

  // State សម្រាប់ទីតាំងអណ្តែតចល័ត (Draggable Position)
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<HTMLButtonElement>(null);
  const dragStartPos = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 });
  const hasMoved = useRef(false);

  // កំណត់ទីតាំងលំនាំដើមពេលទើបបើកដំបូង (ឱ្យនៅខាងស្តាំ ពីលើបាតក្រោម)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const defaultX = window.innerWidth - 155; // កៀកគែមស្តាំ
      const defaultY = window.innerHeight - 130; // លើ Bottom Nav
      setPosition({ x: Math.max(10, defaultX), y: Math.max(80, defaultY) });
    }
  }, []);

  // ដំណើរការពេលចាប់ផ្តើមអូស (Touch លើទូរស័ព្ទ ឬ Mouse លើកុំព្យូទ័រ)
  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    hasMoved.current = false;
    dragStartPos.current = {
      startX: clientX,
      startY: clientY,
      initialX: position.x,
      initialY: position.y,
    };
  };

  // ដំណើរការពេលកំពុងអូសផ្លាស់ទី
  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    const deltaX = clientX - dragStartPos.current.startX;
    const deltaY = clientY - dragStartPos.current.startY;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMoved.current = true;
    }

    const newX = dragStartPos.current.initialX + deltaX;
    const newY = dragStartPos.current.initialY + deltaY;

    // ទប់កុំឱ្យអូសហួសគែមអេក្រង់
    const maxX = typeof window !== 'undefined' ? window.innerWidth - 145 : 300;
    const maxY = typeof window !== 'undefined' ? window.innerHeight - 70 : 600;

    setPosition({
      x: Math.min(Math.max(10, newX), maxX),
      y: Math.min(Math.max(60, newY), maxY),
    });
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    // បើគ្រាន់តែចុច Tap មិនមែនអូសទេ ទើបបើកផ្ទាំងជ្រើសរើសមុខងារ AI
    if (!hasMoved.current) {
      setIsAiMenuOpen((prev) => !prev);
    }
  };

  return (
    <>
      {/* ផ្ទាំងអបអរឆ្នាំថ្មី ២០២៧ រួមទាំងនាទីរាប់ថយក្រោយ */}
      <NewYear2027Banner />

      <div className="flex-1 pb-16 sm:pb-0">{children}</div>

      {/* ប៊ូតុងអណ្ដែត រីករាយបុណ្យណូអ៊ែល (ខាងឆ្វេងក្រោម) + ប៊ូតុងខ្វែងលុប */}
      {isChristmasVisible && (
        <div className="fixed bottom-20 left-3 sm:bottom-6 sm:left-6 z-50 flex flex-col items-start gap-2">
          {isChristmasOpen && (
            <div className="w-64 sm:w-72 bg-gradient-to-br from-red-800 via-red-700 to-emerald-900 text-white p-4 rounded-2xl shadow-2xl border-2 border-amber-300/80 relative">
              <button
                onClick={() => setIsChristmasOpen(false)}
                aria-label="បិទសារជូនពរ"
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center justify-center transition cursor-pointer"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-2xl">🎄</span>
                <h3 className="font-bold text-amber-300 text-sm">រីករាយបុណ្យណូអ៊ែល!</h3>
              </div>
              <p className="text-xs text-red-50/95 leading-relaxed">
                ផ្សារដើមកសិកម្ម សូមជូនពរពុកម៉ែបងប្អូនកសិករ និងអតិថិជនទាំងអស់ ជួបតែសេចក្ដីសុខ សុខភាពល្អ និងភាពរីកចម្រើនគ្រប់ក្រុមគ្រួសារ! 🎅✨
              </p>
            </div>
          )}

          <div className="relative flex items-center">
            <button
              onClick={() => setIsChristmasOpen((prev) => !prev)}
              className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 hover:from-red-700 hover:to-emerald-800 text-white px-3.5 py-2 rounded-full shadow-2xl border-2 border-amber-300/80 font-bold text-xs sm:text-sm cursor-pointer transition transform hover:scale-105 active:scale-95"
            >
              <span className="text-base sm:text-lg animate-bounce">🎅</span>
              <span>រីករាយបុណ្យណូអ៊ែល</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsChristmasOpen(false);
                setIsChristmasVisible(false);
              }}
              aria-label="ខ្វែងលុបប៊ូតុងបុណ្យណូអ៊ែល"
              title="បិទចោល"
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-900 hover:bg-red-600 text-white border border-white text-[10px] font-bold flex items-center justify-center shadow-md cursor-pointer transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* ផ្ទាំងជ្រើសរើសមុខងារ ដើមកសិកម្ម AI (លោតឡើងពេលចុចប៊ូតុងអណ្តែត) */}
      {isAiMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
          onClick={() => setIsAiMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-24 right-4 sm:bottom-24 sm:right-6 z-50 w-72 bg-white rounded-2xl shadow-2xl border border-emerald-100 p-3 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between px-1 pb-1 border-b border-slate-100">
              <span className="text-xs font-bold text-emerald-800">
                🤖 ជ្រើសរើសសេវាកម្ម ដើមកសិកម្ម AI
              </span>
              <button
                onClick={() => setIsAiMenuOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-xs font-bold px-1.5 py-0.5"
              >
                ✕
              </button>
            </div>

            <button
              onClick={() => {
                setIsAiMenuOpen(false);
                setIsChatOpen(true);
              }}
              className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 transition cursor-pointer"
            >
              <span className="text-2xl">💬</span>
              <div>
                <div className="font-bold text-sm">ឆាតសួរឆ្លើយ AI</div>
                <div className="text-[11px] text-emerald-700">
                  ប្រឹក្សាបញ្ហាសត្វឈឺ និងដំណាំភ្លាមៗ
                </div>
              </div>
            </button>

            <button
              onClick={() => {
                setIsAiMenuOpen(false);
                setIsSopOpen(true);
              }}
              className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-950 transition cursor-pointer"
            >
              <span className="text-2xl">🌱</span>
              <div>
                <div className="font-bold text-sm">ក្បួនចិញ្ចឹមសត្វ & ដាំដំណាំ</div>
                <div className="text-[11px] text-teal-700">
                  ឯកសារបច្ចេកទេសស្តង់ដាអន្តរជាតិ (SOP)
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ប៊ូតុងអណ្តែតដែលអាចយកដៃចុចអូសចល័តបានតាមចិត្ត */}
      <button
        ref={dragRef}
        onClick={handleClick}
        onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={handleEnd}
        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseUp={handleEnd}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          touchAction: 'none',
        }}
        className={`fixed z-50 flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3 py-2 rounded-full shadow-2xl border-2 border-white/50 backdrop-blur-sm select-none cursor-grab active:cursor-grabbing font-bold text-xs sm:text-sm transition-shadow ${
          isDragging ? 'scale-105 shadow-emerald-950/40 ring-2 ring-emerald-300' : ''
        }`}
        title="ចុចដើម្បីបើក ដើមកសិកម្ម AI ឬអូសផ្លាស់ប្តូរទីតាំង"
      >
        <span className="text-base sm:text-xl animate-bounce pointer-events-none">🤖</span>
        <span className="pointer-events-none">ដើមកសិកម្ម AI</span>
      </button>

      {/* Bottom Navigation Bar លើទូរស័ព្ទដៃ */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 flex justify-around items-center py-2 z-40 shadow-lg">
        <Link
          href="/"
          className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-emerald-700 active:scale-95 transition"
        >
          <span className="text-lg">🏠</span>
          <span>ទំព័រដើម</span>
        </Link>

        <Link
          href="/sell"
          className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-emerald-700 active:scale-95 transition"
        >
          <span className="text-lg">➕</span>
          <span>ដាក់លក់</span>
        </Link>

        <Link
          href="/my-products"
          className="flex flex-col items-center gap-0.5 text-[11px] font-medium text-slate-600 hover:text-emerald-700 active:scale-95 transition"
        >
          <span className="text-lg">📦</span>
          <span>ទំនិញខ្ញុំ</span>
        </Link>

        {/* បើកកម្មវិធី ក្បួនចិញ្ចឹមសត្វ & ដាំដំណាំ SOP */}
        <button
          onClick={() => setIsSopOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-emerald-700 active:scale-95 transition cursor-pointer"
        >
          <span className="text-lg">🌱</span>
          <span>ក្បួនចិញ្ចឹម-ដាំ</span>
        </button>

        {/* ភ្ជាប់ទៅកាន់ Daem Vet AI Streamlit App */}
        <a
          href="https://daem-vet-ai.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 text-[11px] font-bold text-emerald-700 active:scale-95 transition cursor-pointer"
        >
          <span className="text-lg">🤖</span>
          <span>AI ពេទ្យសត្វ</span>
        </a>
      </nav>

      {/* ផ្ទាំង Popup AI Gemini Chat ចាស់ */}
      <AIChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* ផ្ទាំង Popup ក្បួនចិញ្ចឹមសត្វ និងដាំដំណាំស្តង់ដាអន្តរជាតិ (Streamlit) */}
      {isSopOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-1.5 sm:p-4">
          <div className="bg-white w-full max-w-6xl h-[92vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-emerald-200">
            {/* របារក្បាល Popup */}
            <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
              <div className="font-bold text-xs sm:text-base truncate">
                🌱 ដើមកសិកម្ម AI — ក្បួនចិញ្ចឹមសត្វ & ដាំដំណាំស្តង់ដាអន្តរជាតិ
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    setIsSopOpen(false);
                    setIsChatOpen(true);
                  }}
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                  title="ប្តូរទៅផ្ទាំងឆាត AI"
                >
                  💬 ឆាត AI
                </button>

                <a
                  href="https://animal-husbandry.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-block bg-white/15 hover:bg-white/25 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg transition"
                  title="បើកក្នុង Tab ថ្មីពេញអេក្រង់"
                >
                  ↗ ពេញអេក្រង់
                </a>

                <button
                  onClick={() => setIsSopOpen(false)}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition cursor-pointer"
                >
                  ✕ បិទ
                </button>
              </div>
            </div>

            {/* តួកម្មវិធី Streamlit */}
            <iframe
              src="https://animal-husbandry.streamlit.app/?embed=true"
              className="w-full flex-1 border-none bg-slate-50"
              allow="clipboard-write"
              title="Daem Kasikamm Animal & Crop SOP"
            />
          </div>
        </div>
      )}
    </>
  );
}
