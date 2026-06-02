import React from 'react';

const GearPath = ({ teeth = 8, innerR = 8, outerR = 12 }: { teeth?: number; innerR?: number; outerR?: number }) => {
  const points: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (i * Math.PI) / teeth;
    const r = i % 2 === 0 ? outerR : innerR;
    points.push(`${r * Math.cos(angle)},${r * Math.sin(angle)}`);
  }
  return <polygon points={points.join(' ')} fill="none" stroke="hsl(142, 71%, 45%)" strokeWidth="1" opacity="0.4" />;
};

const GearsBg: React.FC = () => {
  return (
    <svg className="absolute bottom-4 right-4 w-24 h-24 opacity-40" viewBox="-20 -20 60 60">
      <g className="gear-a">
        <GearPath teeth={10} innerR={10} outerR={14} />
        <circle r="4" fill="none" stroke="hsl(142, 71%, 45%)" strokeWidth="0.8" opacity="0.3" />
      </g>
      <g transform="translate(22, 18)" className="gear-b">
        <GearPath teeth={6} innerR={5} outerR={8} />
        <circle r="2.5" fill="none" stroke="hsl(142, 71%, 45%)" strokeWidth="0.8" opacity="0.3" />
      </g>
    </svg>
  );
};

export default GearsBg;
