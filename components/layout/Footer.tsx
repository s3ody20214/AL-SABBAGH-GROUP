'use client';

import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const WHATSAPP_NUMBER = '201098758230';

const quickLinks = [
  { name: 'الرئيسية', href: '#home' },
  { name: 'الخدمات', href: '#services' },
  { name: 'المشاريع', href: '#projects' },
  { name: 'آراء العملاء', href: '#testimonials' },
  { name: 'تواصل معنا', href: '#contact' },
];

const services = [
  'المقاولات العامة',
  'أعمال التشطيب',
  'الإنشاءات',
  'الترميم والتطوير',
  'الأعمال الكهربائية',
  'السباكة والصرف',
];

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    icon: <FaFacebookF className="h-4 w-4" />,
  },
  {
    name: 'Instagram',
    href: '#',
    icon: <FaInstagram className="h-4 w-4" />,
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: <FaWhatsapp className="h-4 w-4" />,
  },
];

const contactInfo = [
  {
    icon: <FaPhoneAlt className="h-3.5 w-3.5" />,
    label: 'الهاتف',
    value: '+20 10 9875 8230',
    href: 'tel:+201098758230',
  },
  {
    icon: <FaWhatsapp className="h-3.5 w-3.5" />,
    label: 'واتساب',
    value: '+20 10 9875 8230',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  {
    icon: <FaEnvelope className="h-3.5 w-3.5" />,
    label: 'البريد',
    value: 'info@elsabbagh-contracting.com',
    href: 'mailto:info@elsabbagh-contracting.com',
  },
  {
    icon: <FaMapMarkerAlt className="h-3.5 w-3.5" />,
    label: 'الموقع',
    value: 'القاهرة، مصر',
    href: '#',
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      {/* CTA Strip */}
      <div className="border-b border-white/10 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row">
          <div>
            <p className="text-lg font-bold text-white">
              هل لديك مشروع في ذهنك؟
            </p>
            <p className="mt-1 text-sm text-slate-400">
              تواصل معنا الآن للحصول على استشارة مجانية وعرض سعر سريع.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أود الاستفسار عن خدماتكم.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
          >
            <FaWhatsapp className="text-base" />
            ابدأ مشروعك الآن
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-xl font-black text-white shadow-lg">
                ص
              </div>
              <div>
                <p className="text-lg font-black">الصباغ</p>
                <p className="text-[0.7rem] uppercase tracking-[0.25em] text-slate-500">
                  CONTRACTING
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              شركة متخصصة في جميع أعمال المقاولات والإنشاءات والتشطيبات، نقدم حلولاً متكاملة
              بجودة عالية وتنفيذ احترافي يواكب تطلعات عملائنا.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 transition hover:bg-amber-500 hover:text-slate-950"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-amber-400">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span className="h-px w-4 bg-slate-700 transition group-hover:w-6 group-hover:bg-amber-400" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-amber-400">
              خدماتنا
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span className="h-px w-4 bg-slate-700 transition group-hover:w-6 group-hover:bg-amber-400" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-amber-400">
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group flex items-start gap-3 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-amber-400 transition group-hover:bg-amber-500/20">
                      {item.icon}
                    </span>
                    <span className="break-all leading-6">{item.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-center text-xs text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between md:text-right">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="text-slate-400">شركة الصباغ للمقاولات العامة.</span>{' '}
          جميع الحقوق محفوظة.
        </p>
        <p className="text-slate-600">
          El Sabbagh General Contracting Co.
        </p>
      </div>
    </footer>
  );
}