import Link from 'next/link';
import { FaHome, FaWhatsapp, FaHardHat } from 'react-icons/fa';

export const metadata = {
  title: 'الصفحة غير موجودة — 404',
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 text-center text-white">
      {/* Background glow blobs */}
      <div className="absolute left-1/4 top-1/4 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 translate-x-1/2 translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-lg">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-500/15 text-amber-400">
          <FaHardHat className="text-4xl" />
        </div>

        {/* 404 */}
        <p className="text-[7rem] font-black leading-none tracking-tight text-white/10 sm:text-[10rem]">
          404
        </p>

        <h1 className="-mt-4 text-2xl font-bold text-white sm:text-3xl">
          هذه الصفحة غير موجودة
        </h1>

        <p className="mt-4 text-base leading-8 text-slate-400">
          يبدو أن الصفحة التي تبحث عنها قد نُقلت أو حُذفت أو لم تكن موجودة أصلاً.
          يمكنك العودة للرئيسية أو التواصل معنا مباشرة.
        </p>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Actions */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400 sm:w-auto"
          >
            <FaHome className="text-base" />
            العودة للرئيسية
          </Link>

          <a
            href="https://wa.me/201098758230"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10 sm:w-auto"
          >
            <FaWhatsapp className="text-base text-emerald-400" />
            تواصل معنا
          </a>
        </div>

        {/* Brand footer */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-sm font-black text-white">
            ص
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-white">الصباغ للمقاولات</p>
            <p className="text-[0.65rem] uppercase tracking-widest text-slate-600">
              El Sabbagh Contracting
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}