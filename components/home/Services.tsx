'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { services } from '@/lib/data';
import SectionTitle from '@/components/ui/SectionTitle';

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          subtitle="خدماتنا"
          title="ما الذي نقدمه لك"
          description="نقدم مجموعة متكاملة من الخدمات الهندسية والإنشائية لتلبية جميع احتياجاتك بأعلى معايير الجودة والاحترافية."
        />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          transition={{ duration: 0.6 }}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-2xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-amber-500 via-amber-400 to-orange-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 transition-all duration-300 group-hover:scale-105 group-hover:bg-amber-100">
                  <Icon className="h-8 w-8 text-amber-500" />
                </div>

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  {service.titleEn}
                </p>

                <h3 className="mb-3 text-xl font-black text-slate-900">
                  {service.titleAr}
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}