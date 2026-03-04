'use client';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export const GradientBackground = () => {
  const frame = useCurrentFrame();
  const progress = (frame % 300) / 300;
  
  const x1 = Math.sin(progress * Math.PI * 2) * 50 + 50;
  const y1 = Math.cos(progress * Math.PI * 2) * 50 + 50;
  
  const x2 = Math.cos(progress * Math.PI * 2) * 50 + 50;
  const y2 = Math.sin(progress * Math.PI * 2) * 50 + 50;

  return (
    <AbsoluteFill style={{ 
      background: '#0A192F',
      backgroundImage: `radial-gradient(circle at ${x1}% ${y1}%, rgba(212, 175, 55, 0.15) 0%, transparent 60%), radial-gradient(circle at ${x2}% ${y2}%, rgba(255, 255, 255, 0.05) 0%, transparent 60%)`
    }} />
  );
};
