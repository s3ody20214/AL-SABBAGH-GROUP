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
        <p className="mb-3 text-sm font-bold tracking-[0.25em] text-amber-500 uppercase">
          {subtitle}
        </p>
      )}

      <h2 className="text-3xl font-black text-slate-900 sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>

      <div
        className={`mt-4 flex ${
          center ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-1 w-20 rounded-full bg-gradient-to-l from-amber-500 via-emerald-500 to-cyan-500" />
      </div>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-slate-600 leading-7 ${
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