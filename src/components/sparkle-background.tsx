
"use client";

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function SparkleBackground() {
  const [sparkles, setSparkles] = useState<{ id: number; top: string; left: string; delay: string; size: string }[]>([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 4 + 2}px`,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none gradient-bg">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute rounded-full bg-gold animate-sparkle opacity-0"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: sparkle.delay,
            boxShadow: '0 0 10px 1px rgba(248, 206, 68, 0.6)',
          }}
        />
      ))}
    </div>
  );
}
