'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaTimes } from 'react-icons/fa';

const WHATSAPP_NUMBER = '201103009599';
const WHATSAPP_DEFAULT_MSG = 'السلام عليكم، أود الاستفسار عن خدماتكم.';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasShownOnce, setHasShownOnce] = useState(false);

  useEffect(() => {
    if (hasShownOnce) return;

    const timer = setTimeout(() => {
      setShowTooltip(true);
      setHasShownOnce(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [hasShownOnce]);

  useEffect(() => {
    if (!showTooltip) return;

    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, [showTooltip]);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MSG
  )}`;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-3 sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative max-w-[220px] rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xl"
          >
            <span className="absolute -bottom-2 left-6 h-4 w-4 rotate-45 border-r border-b border-slate-200 bg-white" />

            <div className="pr-6">
              <p className="text-sm font-bold text-slate-900">تحدث معنا مباشرة</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                تواصل عبر واتساب للحصول على استشارة أو عرض سعر سريع.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="إغلاق"
            >
              <FaTimes className="text-xs" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-green-500/25 transition-shadow hover:shadow-green-500/40 sm:h-14 sm:w-14"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping" />
        <span className="relative flex items-center justify-center">
          <FaWhatsapp className="text-2xl text-white" />
        </span>
      </motion.a>
    </div>
  );
}