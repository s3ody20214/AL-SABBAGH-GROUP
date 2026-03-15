import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'شركة الصباغ للمقاولات العامة';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e293b 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glow top-right */}
        <div
          style={{
            position: 'absolute',
            top: '-80px',
            right: '-80px',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(245,158,11,0.12)',
            filter: 'blur(60px)',
          }}
        />

        {/* Glow bottom-left */}
        <div
          style={{
            position: 'absolute',
            bottom: '-80px',
            left: '-80px',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'rgba(56,189,248,0.08)',
            filter: 'blur(60px)',
          }}
        />

        {/* Content */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0px',
          }}
        >
          {/* Logo badge */}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '36px',
              fontWeight: 900,
              color: 'white',
              marginBottom: '28px',
              boxShadow: '0 20px 60px rgba(245,158,11,0.35)',
            }}
          >
            ص
          </div>

          {/* EN label */}
          <div
            style={{
              fontSize: '14px',
              fontWeight: 600,
              letterSpacing: '0.3em',
              color: '#f59e0b',
              marginBottom: '16px',
              textTransform: 'uppercase',
            }}
          >
            EL SABBAGH CONTRACTING
          </div>

          {/* Main title */}
          <div
            style={{
              fontSize: '58px',
              fontWeight: 900,
              color: 'white',
              textAlign: 'center',
              lineHeight: 1.2,
              marginBottom: '20px',
            }}
          >
            شركة الصباغ للمقاولات
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: '22px',
              color: 'rgba(255,255,255,0.6)',
              textAlign: 'center',
              maxWidth: '760px',
              lineHeight: 1.5,
            }}
          >
            مقاولات • إنشاءات • تشطيبات — جودة عالية وتنفيذ احترافي
          </div>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: '40px',
              marginTop: '48px',
            }}
          >
            {[
              { val: '+15', label: 'سنة خبرة' },
              { val: '+120', label: 'مشروع منجز' },
              { val: '+60', label: 'عميل سعيد' },
              { val: '100%', label: 'التزام بالجودة' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '16px 28px',
                  gap: '4px',
                }}
              >
                <span style={{ fontSize: '28px', fontWeight: 900, color: '#f59e0b' }}>
                  {stat.val}
                </span>
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}