'use client';

import { useState, useEffect, useRef } from 'react';

interface StatItemProps {
  number: number;
  label: string;
  suffix?: string;
}

function StatItem({ number, label, suffix = '' }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = number;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div ref={elementRef} className="text-center">
      <div className="text-4xl md:text-6xl font-bold text-[#d4af37] mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-white font-semibold text-lg">{label}</div>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-[#1a365d] to-[#2c5282]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-6">Números que Hablan por Nosotros</h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            La confianza de miles de familias respalda nuestra calidad
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem number={50000} label="Familias Satisfechas" suffix="+" />
          <StatItem number={15} label="Años de Experiencia" />
          <StatItem number={99} label="Satisfacción del Cliente" suffix="%" />
          <StatItem number={24} label="Atención al Cliente" suffix="h" />
        </div>
      </div>
    </section>
  );
}
