'use client';

import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaArrowRight,
} from 'react-icons/fa';
import SectionTitle from '@/components/ui/SectionTitle';

const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'الاسم يجب أن يكون حرفين على الأقل')
    .max(100, 'الاسم طويل جداً'),
  phone: z
    .string()
    .min(8, 'رقم الهاتف غير صالح')
    .max(20, 'رقم الهاتف غير صالح'),
  email: z
    .string()
    .min(1, 'البريد الإلكتروني مطلوب')
    .email('البريد الإلكتروني غير صالح'),
  service: z.string().min(1, 'يرجى اختيار الخدمة'),
  message: z
    .string()
    .min(10, 'الرسالة يجب أن تكون 10 أحرف على الأقل')
    .max(1000, 'الرسالة طويلة جداً'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// ← غيّر هذا الرقم للرقم الصحيح (بدون + أو مسافات)
const WHATSAPP_NUMBER = '201098758230';

const serviceOptions = [
  'المقاولات العامة',
  'أعمال التشطيب',
  'الإنشاءات',
  'الترميم والتطوير',
  'الأعمال الكهربائية',
  'السباكة والصرف',
  'الأعمال المعمارية',
  'الهدم والإزالة',
];

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    // تأخير بسيط لإظهار حالة "جاري الإرسال"
    await new Promise((resolve) => setTimeout(resolve, 800));

    // بناء رسالة واتساب منسّقة
    const message = [
      `*طلب جديد من موقع شركة الصباغ للمقاولات*`,
      ``,
      `👤 *الاسم:* ${values.name}`,
      `📞 *الهاتف:* ${values.phone}`,
      `📧 *البريد:* ${values.email}`,
      `🔧 *الخدمة المطلوبة:* ${values.service}`,
      `📝 *تفاصيل المشروع:*`,
      `${values.message}`,
    ].join('\n');

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');

    reset();
  };

  const contactCards = [
    {
      id: 1,
      icon: FaPhoneAlt,
      title: 'اتصل بنا',
      value: '+20 10 9875 8230',
      href: 'tel:+201098758230',
    },
    {
      id: 2,
      icon: FaWhatsapp,
      title: 'واتساب',
      value: '+20 10 9875 8230',
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
    },
    {
      id: 3,
      icon: FaEnvelope,
      title: 'البريد الإلكتروني',
      value: 'info@elsabbagh-contracting.com',
      href: 'mailto:info@elsabbagh-contracting.com',
    },
    {
      id: 4,
      icon: FaMapMarkerAlt,
      title: 'الموقع',
      value: 'القاهرة، مصر',
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 text-slate-900"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-emerald-100 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-100 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            title="تواصل معنا"
            subtitle="جاهزون لتنفيذ مشاريعكم بأعلى معايير الجودة والالتزام. تواصل معنا الآن للحصول على استشارة أو عرض سعر."
          />
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* ===== بطاقة معلومات التواصل ===== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl"
          >
            <div className="max-w-lg">
              <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
                El Sabbagh Contracting
              </span>

              <h3 className="mt-6 text-3xl font-bold leading-tight md:text-4xl">
                شركة الصباغ للمقاولات العامة
              </h3>

              <p className="mt-5 text-base leading-8 text-white/70">
                نقدم حلولاً متكاملة في جميع أعمال المقاولات والإنشاءات والتشطيبات،
                مع التركيز على الجودة، الدقة، والالتزام الكامل بمواعيد التسليم.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {contactCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <motion.a
                    key={card.id}
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      card.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-emerald-400/40 hover:bg-white/8"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                        <Icon className="text-lg" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm text-white/60">{card.title}</p>
                        <p className="mt-1 break-words font-semibold text-white">
                          {card.value}
                        </p>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-lg font-semibold">تواصل سريع عبر واتساب</h4>
                  <p className="mt-1 text-sm text-white/70">
                    راسلنا مباشرة لطلب عرض سعر أو الاستفسار عن خدماتنا.
                  </p>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 font-semibold text-white transition hover:bg-emerald-600"
                >
                  <FaWhatsapp />
                  واتساب الآن
                </a>
              </div>
            </div>
          </motion.div>

          {/* ===== فورم الطلب ===== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-900">
                اطلب استشارة أو عرض سعر
              </h3>
              <p className="mt-2 text-slate-600">
                املأ النموذج وسنتواصل معك عبر واتساب في أقرب وقت.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    الاسم
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500"
                    placeholder="اكتب الاسم"
                  />
                  {errors.name ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    رقم الهاتف
                  </label>
                  <input
                    type="text"
                    {...register('phone')}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500"
                    placeholder="اكتب رقم الهاتف"
                  />
                  {errors.phone ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.phone.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500"
                    placeholder="example@email.com"
                  />
                  {errors.email ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    الخدمة المطلوبة
                  </label>
                  <select
                    {...register('service')}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500"
                  >
                    <option value="">اختر الخدمة</option>
                    {serviceOptions.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.service.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  تفاصيل المشروع
                </label>
                <textarea
                  rows={6}
                  {...register('message')}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500"
                  placeholder="اكتب تفاصيل المشروع أو الاستفسار"
                />
                {errors.message ? (
                  <p className="mt-2 text-sm text-red-500">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  {isSubmitSuccessful ? (
                    <span className="font-medium text-emerald-600">
                      ✓ تم فتح واتساب بنجاح — أرسل الرسالة للتواصل معنا.
                    </span>
                  ) : (
                    <>
                      <FaWhatsapp className="text-emerald-500" />
                      سيتم إرسال طلبك عبر واتساب مباشرة.
                    </>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? 'جاري التحضير...' : 'إرسال عبر واتساب'}
                  {isSubmitting ? null : <FaArrowRight />}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}