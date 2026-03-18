'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects, type Project } from '@/lib/data';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import {
  FaMapMarkerAlt,
  FaBuilding,
  FaArrowLeft,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

type CategoryFilter = 'all' | Project['category'];

const filters: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'residential', label: 'سكني' },
  { key: 'commercial', label: 'تجاري' },
  { key: 'finishing', label: 'تشطيبات' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const openLightbox = (index: number) => {
    setSelectedProjectIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedProjectIndex(null);
    document.body.style.overflow = '';
  };

  const showPrev = () => {
    if (selectedProjectIndex === null) return;
    setSelectedProjectIndex(
      selectedProjectIndex === 0 ? filteredProjects.length - 1 : selectedProjectIndex - 1
    );
  };

  const showNext = () => {
    if (selectedProjectIndex === null) return;
    setSelectedProjectIndex(
      selectedProjectIndex === filteredProjects.length - 1 ? 0 : selectedProjectIndex + 1
    );
  };

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedProjectIndex === null) return;

      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showNext();
      if (event.key === 'ArrowRight') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectIndex, filteredProjects.length]);

  const selectedProject =
    selectedProjectIndex !== null ? filteredProjects[selectedProjectIndex] : null;

  return (
    <>
      <section id="projects" className="relative overflow-hidden bg-slate-50 py-20 md:py-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-emerald-100/80 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-amber-100/80 blur-3xl" />
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <SectionTitle
              subtitle="أعمالنا"
              title="مشاريع حديثة"
              description="نفخر بتقديم مجموعة من المشاريع المتميزة التي تعكس خبرتنا وجودة التنفيذ في المشاريع السكنية والتجارية وأعمال التشطيب."
            />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.key);
                  setSelectedProjectIndex(null);
                }}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'border-amber-500 bg-amber-500 text-white shadow-lg shadow-amber-500/20'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:text-amber-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div ref={ref} className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                inView={inView}
                onOpen={() => openLightbox(index)}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button href="#contact" variant="outline">
              اطلب عرض سعر لمشروع مشابه
            </Button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectLightbox
            project={selectedProject}
            currentIndex={selectedProjectIndex ?? 0}
            total={filteredProjects.length}
            onClose={closeLightbox}
            onPrev={showPrev}
            onNext={showNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}

type ProjectCardProps = {
  project: Project;
  index: number;
  inView: boolean;
  onOpen: () => void;
};

function ProjectCard({ project, index, inView, onOpen }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  const categoryLabel = {
    residential: 'سكني',
    commercial: 'تجاري',
    finishing: 'تشطيبات',
  }[project.category];

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:shadow-2xl"
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-right"
        aria-label={`عرض المشروع ${project.title}`}
      >
        <div className="relative h-72 overflow-hidden">
          {!imageError ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              onError={() => setImageError(true)}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900">
              <FaBuilding className="text-5xl text-white/40" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent" />

          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-amber-500 via-orange-400 to-amber-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute right-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950 shadow-lg">
              {project.type}
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {categoryLabel}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <h3 className="text-xl font-extrabold leading-snug">{project.title}</h3>

            <div className="mt-3 flex items-center gap-2 text-sm text-slate-200">
              <FaMapMarkerAlt className="text-amber-400" />
              <span>{project.location}</span>
            </div>

            <div className="mt-5 overflow-hidden">
              <div className="flex translate-y-4 items-center gap-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span>عرض تفاصيل المشروع</span>
                <FaArrowLeft className="text-xs" />
              </div>
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

type ProjectLightboxProps = {
  project: Project;
  currentIndex: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

function ProjectLightbox({
  project,
  currentIndex,
  total,
  onClose,
  onPrev,
  onNext,
}: ProjectLightboxProps) {
  const [imageError, setImageError] = useState(false);

  const categoryLabel = {
    residential: 'سكني',
    commercial: 'تجاري',
    finishing: 'تشطيبات',
  }[project.category];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl"
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 24 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white transition hover:bg-black/55"
          aria-label="إغلاق"
        >
          <FaTimes />
        </button>

        <button
          type="button"
          onClick={onPrev}
          className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white transition hover:bg-black/55"
          aria-label="السابق"
        >
          <FaChevronRight />
        </button>

        <button
          type="button"
          onClick={onNext}
          className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white transition hover:bg-black/55"
          aria-label="التالي"
        >
          <FaChevronLeft />
        </button>

        <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[620px]">
            {!imageError ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                onError={() => setImageError(true)}
                className="object-cover"
                sizes="100vw"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-700 to-slate-950">
                <FaBuilding className="text-6xl text-white/30" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          </div>

          <div className="flex flex-col justify-between p-6 text-white sm:p-8">
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950">
                  {project.type}
                </span>
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white">
                  {categoryLabel}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-black leading-snug sm:text-3xl">
                {project.title}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-slate-300">
                <FaMapMarkerAlt className="text-amber-400" />
                <span>{project.location}</span>
              </div>

              <p className="mt-6 leading-8 text-slate-300">
                مشروع يعكس جودة التنفيذ والاهتمام بالتفاصيل في جميع المراحل، بداية من التخطيط
                وحتى التسليم النهائي، مع الالتزام بالمعايير الفنية والزمنية المطلوبة.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                مشروع {currentIndex + 1} من {total}
              </div>

              <Button href="#contact" variant="primary" className="w-full" onClick={onClose}>
                اطلب مشروع مشابه
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}