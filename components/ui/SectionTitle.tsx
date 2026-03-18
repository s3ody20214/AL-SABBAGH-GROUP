import React from 'react';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  center = true,
}) => {
  return (
    <div className={`mb-16 ${center ? 'text-center mx-auto' : ''}`}>
      
      {subtitle && (
        <p className="mb-3 text-xs font-bold tracking-[0.35em] text-amber-500 uppercase opacity-90">
          {subtitle}
        </p>
      )}

      <h2 className="text-3xl font-black leading-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]">
        <span className="bg-gradient-to-l from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>

      <div
        className={`mt-5 flex ${
          center ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[3px] w-16 rounded-full bg-gradient-to-l from-amber-500 via-emerald-500 to-cyan-500 opacity-90" />
      </div>

      {description && (
        <p
          className={`mt-6 max-w-2xl text-[15px] leading-8 text-slate-600 ${
            center ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;