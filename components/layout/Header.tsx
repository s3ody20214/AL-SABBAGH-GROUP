'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import Button from '@/components/ui/Button';

const navItems = [
  { name: 'الرئيسية', href: '#home', id: 'home' },
  { name: 'الخدمات', href: '#services', id: 'services' },
  { name: 'المشاريع', href: '#projects', id: 'projects' },
  { name: 'آراء العملاء', href: '#testimonials', id: 'testimonials' },
  { name: 'تواصل معنا', href: '#contact', id: 'contact' },
];

const WHATSAPP_NUMBER = '201103009599';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(sectionIds[i]);

        if (!section) continue;

        if (scrollPosition >= section.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-slate-200/80 bg-white/90 shadow-xl backdrop-blur-xl'
            : 'bg-white/80 backdrop-blur-md'
        }`}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between py-2">
            <Link href="/" className="flex items-center" aria-label="العودة للرئيسية">
              <Image
                src="/images/logo.png"
                alt="AL-SABBAGH GROUP"
                width={120}
                height={40}
                priority
                className="h-7 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
              />
            </Link>

            <nav className="hidden items-center gap-2 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-amber-600'
                    }`}
                  >
                    {item.name}

                    <span
                      className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-amber-500 transition-all duration-300 ${
                        isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-green-500 hover:bg-green-50 hover:text-green-600"
                aria-label="واتساب"
              >
                <FaWhatsapp className="text-lg" />
              </a>

              <Button href="#contact" variant="primary" className="shadow-lg">
                اطلب عرض سعر
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 md:hidden"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>
        </div>

        <div
          className={`absolute bottom-0 right-0 h-[2px] bg-gradient-to-l from-amber-500 via-emerald-500 to-cyan-500 transition-all duration-300 ${
            isScrolled ? 'w-full opacity-100' : 'w-0 opacity-0'
          }`}
        />
      </header>

      <div
        className={`fixed inset-0 z-40 bg-slate-950/55 backdrop-blur-sm transition-all duration-300 md:hidden ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeMenu}
      />

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[85%] max-w-sm border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 md:hidden ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <Link href="/" className="flex items-center" onClick={closeMenu} aria-label="العودة للرئيسية">
            <Image
              src="/images/logo.png"
              alt="AL-SABBAGH GROUP"
              width={120}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-100"
            onClick={closeMenu}
            aria-label="إغلاق القائمة"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex h-[calc(100%-76px)] flex-col justify-between px-5 py-6">
          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`block rounded-2xl px-4 py-3 text-base font-semibold transition ${
                    isActive
                      ? 'bg-amber-50 text-amber-700'
                      : 'text-slate-800 hover:bg-slate-100 hover:text-amber-700'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="space-y-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 font-semibold text-green-700 transition hover:bg-green-100"
            >
              <FaWhatsapp />
              <span>تواصل عبر واتساب</span>
            </a>

            <Button
              href="#contact"
              variant="primary"
              className="flex w-full justify-center"
              onClick={closeMenu}
            >
              اطلب عرض سعر
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}