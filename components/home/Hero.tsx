'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { stats } from '@/lib/data';
import Button from '@/components/ui/Button';
import CountUp from '@/components/ui/CountUp';
import {
  FaBuilding,
  FaPhoneAlt,
  FaArrowLeft,
  FaShieldAlt,
  FaCheckCircle,
} from 'react-icons/fa';

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 pt-28 pb-20 text-white md:pt-36 md:pb-28"
    >
      <div className="absolute inset-0">
        {!imageError ? (
          <Image
            src="/images/hero-bg.jpg"
            alt="AL-SABBAGH GROUP"
            fill
            priority
            onError={() => setImageError(true)}
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.18),_transparent_30%),linear-gradient(135deg,#020617_0%,#0f172a_45%,#1e293b_100%)]" />
        )}

        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-l from-slate-950/95 via-slate-950/75 to-slate-900/45" />
      </div>

      <div className="absolute inset-0 opacity-15">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <motion.div
        animate={{ y: [0, -12, 0], x: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 right-16 h-44 w-44 rounded-full bg-amber-400/15 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-10 h-52 w-52 rounded-full bg-sky-400/12 blur-3xl"
      />
      <div className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="relative z-10 container mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-300 backdrop-blur-sm">
            <FaShieldAlt className="text-xs" />
            <span>خبرة، جودة، والتزام في التنفيذ</span>
          </div>

          <p className="mb-4 text-xs font-semibold tracking-[0.45em] text-amber-400 sm:text-sm">
            AL-SABBAGH GROUP
          </p>

          <h1 className="max-w-3xl text-4xl leading-[1.15] font-black sm:text-5xl lg:text-6xl">
            حلول متكاملة في
            <br />
            <span className="bg-gradient-to-l from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              المقاولات والإنشاءات
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-[1.05rem]">
            AL-SABBAGH GROUP تقدم خدمات احترافية في جميع أعمال المقاولات العامة،
            الإنشاءات، التشطيبات، والترميم، مع التزام كامل بالجودة، الدقة، وتسليم
            المشاريع بأعلى مستوى من الاحترافية.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects" variant="primary" className="min-w-[180px] shadow-lg">
              <FaBuilding className="text-base" />
              <span>استعرض مشاريعنا</span>
            </Button>

            <Button
              href="#contact"
              variant="outline"
              className="min-w-[180px] border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <FaPhoneAlt className="text-sm" />
              <span>اطلب عرض سعر</span>
            </Button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <span className="text-emerald-400">
                <FaCheckCircle />
              </span>
              <span className="text-sm text-slate-200">تنفيذ احترافي</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <span className="text-amber-400">
                <FaCheckCircle />
              </span>
              <span className="text-sm text-slate-200">التزام بالمواعيد</span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
              <span className="text-sky-400">
                <FaCheckCircle />
              </span>
              <span className="text-sm text-slate-200">جودة معتمدة</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.2 + index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-white/10 bg-white/10 p-6 transition-all duration-300 hover:bg-white/15"
                >
                  <p className="text-3xl font-black text-amber-400 sm:text-4xl">
                    {stat.label === 'التزام بالجودة' ? (
                      <CountUp end={100} suffix="%" />
                    ) : stat.label === 'سنة خبرة' ? (
                      <CountUp end={15} prefix="+" />
                    ) : stat.label === 'مشروع منجز' ? (
                      <CountUp end={120} prefix="+" />
                    ) : stat.label === 'عميل سعيد' ? (
                      <CountUp end={60} prefix="+" />
                    ) : (
                      stat.value
                    )}
                  </p>
                  <p className="mt-2 text-sm text-slate-200">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-amber-400/15 bg-slate-950/35 p-5">
              <p className="text-sm font-semibold text-amber-300">لماذا AL-SABBAGH GROUP؟</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                لأننا نركز على جودة التنفيذ، وضوح التعامل، والمتابعة الدقيقة لكل
                مرحلة من مراحل المشروع من البداية وحتى التسليم النهائي.
              </p>

              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-amber-300"
              >
                ابدأ مشروعك الآن
                <FaArrowLeft className="text-xs" />
              </a>
            </div>
          </div>

          <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-amber-400/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-sky-400/10 blur-2xl" />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}