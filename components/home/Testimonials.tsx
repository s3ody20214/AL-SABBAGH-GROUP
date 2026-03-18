'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '@/lib/data';
import SectionTitle from '@/components/ui/SectionTitle';

const AUTO_PLAY_INTERVAL = 5000;

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  if (!testimonials.length) return null;

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const current = testimonials[activeIndex];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0))
      .join('');
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
    }),
  };

  return (
    <section id="testimonials" className="relative overflow-hidden bg-slate-950 py-20 text-white md:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            title="آراء عملائنا"
            subtitle="نفخر بثقة عملائنا ونسعى دائماً لتقديم أعلى مستوى من الجودة والالتزام في تنفيذ المشاريع."
          />
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl md:p-8">
            <div className="absolute -left-3 top-8 hidden rounded-2xl bg-amber-500 p-4 text-white shadow-lg md:block">
              <FaQuoteLeft className="text-xl" />
            </div>

            <div className="relative min-h-[360px] md:min-h-[280px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)]"
                >
                  <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/6 p-6">
                    <div>
                      <div className="mb-5 flex items-center gap-4">
                        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-2xl font-bold text-white shadow-lg">
                          {getInitials(current.name)}
                        </div>

                        <div>
                          <h3 className="text-xl font-bold">{current.name}</h3>
                          <p className="mt-1 text-sm text-white/70">
                            {current.position}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/65">
                      شهادات حقيقية تعكس جودة التنفيذ، الالتزام، والاحترافية في إدارة المشاريع.
                    </div>
                  </div>

                  <div className="flex flex-col justify-center">
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, duration: 0.4 }}
                      className="text-lg leading-8 text-white/90 md:text-[22px]"
                    >
                      “{current.content}”
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      className="mt-8 flex flex-wrap items-center gap-3"
                    >
                      <div className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-300">
                        جودة عالية
                      </div>
                      <div className="rounded-full border border-orange-400/30 bg-orange-400/10 px-4 py-2 text-sm text-orange-300">
                        التزام بالمواعيد
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75">
                        فريق محترف
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.28, duration: 0.4 }}
                      className="mt-10 flex items-center justify-between gap-4"
                    >
                      <div className="text-sm text-white/60">
                        عميل {activeIndex + 1} من {testimonials.length}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous testimonial"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                        >
                          <FaArrowLeft />
                        </button>

                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next testimonial"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                        >
                          <FaArrowRight />
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-10 bg-amber-400'
                      : 'w-3 bg-white/25 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <h4 className="text-3xl font-bold text-amber-400">+15</h4>
              <p className="mt-2 text-sm text-white/70">سنة خبرة</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <h4 className="text-3xl font-bold text-amber-400">+120</h4>
              <p className="mt-2 text-sm text-white/70">مشروع منجز</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <h4 className="text-3xl font-bold text-amber-400">100%</h4>
              <p className="mt-2 text-sm text-white/70">التزام بالجودة</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}