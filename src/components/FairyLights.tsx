import React from 'react';

interface FairyLightsProps {
  enabled: boolean;
}

const BULBS = [
  { left: '4%', top: 10, delay: '0s', size: 7 },
  { left: '10%', top: 16, delay: '0.7s', size: 6 },
  { left: '17%', top: 11, delay: '1.4s', size: 8 },
  { left: '24%', top: 18, delay: '0.3s', size: 6 },
  { left: '31%', top: 12, delay: '1.9s', size: 7 },
  { left: '39%', top: 17, delay: '0.9s', size: 6 },
  { left: '47%', top: 10, delay: '1.2s', size: 8 },
  { left: '55%', top: 18, delay: '0.4s', size: 6 },
  { left: '63%', top: 12, delay: '1.6s', size: 7 },
  { left: '71%', top: 17, delay: '0.2s', size: 6 },
  { left: '79%', top: 11, delay: '1.1s', size: 8 },
  { left: '87%', top: 16, delay: '0.6s', size: 6 },
  { left: '94%', top: 10, delay: '1.5s', size: 7 },
];

export const FairyLights: React.FC<FairyLightsProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-20 h-12 overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-9 w-full opacity-45"
      >
        <path
          d="M0,4 Q100,22 200,8 T400,10 T600,8 T800,12 T1000,8 T1200,6"
          fill="none"
          stroke="#9E7834"
          strokeWidth="1.2"
        />
      </svg>
      {BULBS.map((b, idx) => (
        <span
          key={idx}
          className="animate-twinkle absolute rounded-full"
          style={{
            left: b.left,
            top: `${b.top}px`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDelay: b.delay,
            background: 'radial-gradient(circle, #FFF4C8 0%, #F6C87A 55%, rgba(246,200,122,0) 100%)',
            boxShadow: '0 0 12px 3px rgba(246, 200, 122, 0.55)',
          }}
        />
      ))}
    </div>
  );
};
