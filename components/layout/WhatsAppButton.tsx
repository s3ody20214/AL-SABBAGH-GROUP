'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';

const WHATSAPP_NUMBER = '201098758230';
const WHATSAPP_DEFAULT_MSG = 'السلام عليكم، أود الاستفسار عن خدماتكم.';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasShownOnce, setHasShownOnce] = useState(false);

  // تظهر الـ tooltip تلقائياً بعد 3 ثوانٍ من فتح الصفحة (مرة واحدة فقط)
  useEffect(() => {
    if (hasShownOnce) return;
    const timer = setTimeout(() => {
      setShowTooltip(true);
      setHasShownOnce(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [hasShownOnce]);

  // تختفي الـ tooltip تلقائياً بعد 5 ثوانٍ
  useEffect(() => {
    if (!showTooltip) return;
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, [showTooltip]);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MSG)}`;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -12, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -8, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="relative flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-2xl ring-1 ring-black/5"
          >
            {/* Tail */}
            <span className="absolute -bottom-2 left-6 h-4 w-4 rotate-45 bg-white shadow-sm ring-1 ring-black/5 clip-none" />

            <div className="flex-1">
              <p className="text-sm font-bold text-slate-900">تحدث معنا مباشرة</p>
              <p className="text-xs text-slate-500">نرد في أقل من دقيقة</p>
            </div>

            <button
              onClick={() => setShowTooltip(false)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="إغلاق"
            >
              <FaTimes className="text-xs" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl shadow-green-500/30 transition-shadow hover:shadow-green-500/50 sm:h-auto sm:w-auto sm:rounded-full sm:px-5 sm:py-3"
      >
        {/* Pulse rings */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-15 [animation-delay:0.4s]" />

        <span className="relative flex items-center gap-2">
          <FaWhatsapp className="text-2xl text-white sm:text-xl" />
          <span className="hidden text-sm font-bold text-white sm:inline">واتساب</span>
        </span>
      </motion.a>
    </div>
  );
}