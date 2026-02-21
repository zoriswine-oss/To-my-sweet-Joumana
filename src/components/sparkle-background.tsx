"use client";

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function SparkleBackground() {
  const [sparkles, setSparkles] = useState<{ id: number; top: string; left: string; delay: string; size: string; color: string }[]>([]);

  useEffect(() => {
    const colors = ['#FFB6C1', '#FF69B4', '#FFFFFF', '#F8CE44', '#FF0000'];
    const newSparkles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 6 + 3}px`,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none gradient-bg">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute rounded-full animate-sparkle opacity-0"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
            backgroundColor: sparkle.color,
            animationDelay: sparkle.delay,
            boxShadow: `0 0 15px 2px ${sparkle.color}80`,
          }}
        />
      ))}
      
      {/* Floating ribbons and bows as decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-10 left-[10%] text-6xl animate-bounce" style={{ animationDuration: '3s' }}>🎀</div>
        <div className="absolute top-40 right-[15%] text-5xl animate-bounce" style={{ animationDuration: '4s' }}>🌸</div>
        <div className="absolute bottom-20 left-[20%] text-7xl animate-pulse">🎀</div>
        <div className="absolute bottom-40 right-[10%] text-6xl animate-pulse">🌸</div>
      </div>
    </div>
  );
}