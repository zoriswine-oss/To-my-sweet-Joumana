
"use client";

import React, { useEffect, useState } from 'react';

export function SparkleBackground() {
  const [sparkles, setSparkles] = useState<{ id: number; top: string; left: string; delay: string; size: string; color: string }[]>([]);

  useEffect(() => {
    const colors = ['#FFB6C1', '#FF69B4', '#FFFFFF', '#F8CE44', '#FF0000', '#DC143C'];
    const newSparkles = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 8 + 4}px`,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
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
            boxShadow: `0 0 20px 4px ${sparkle.color}99`,
          }}
        />
      ))}
      
      {/* Decorative overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-[1px]" />
    </div>
  );
}
