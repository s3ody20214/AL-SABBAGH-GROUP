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
    <section id="services" className="...">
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
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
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
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-amber-300 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 transition-colors duration-300 group-hover:bg-amber-100">
                  <Icon className="h-8 w-8 text-amber-500" />
                </div>

                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {service.titleEn}
                </p>

                <h3 className="mb-3 text-xl font-black text-slate-900">{service.titleAr}</h3>

                <p className="text-sm leading-7 text-slate-600">{service.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
